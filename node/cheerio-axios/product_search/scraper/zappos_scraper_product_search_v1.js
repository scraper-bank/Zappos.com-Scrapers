const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const { promisify } = require('util');

const API_KEY = 'YOUR-API_KEY';

/**
 * Generate output filename with current timestamp
 * @returns {string} Output filename
 */
function generateOutputFilename() {
    const now = new Date();
    const timestamp = now.getFullYear().toString() +
        (now.getMonth() + 1).toString().padStart(2, '0') +
        now.getDate().toString().padStart(2, '0') + '_' +
        now.getHours().toString().padStart(2, '0') +
        now.getMinutes().toString().padStart(2, '0') +
        now.getSeconds().toString().padStart(2, '0');
    return 'zappos_com_product_search_page_scraper_data_' + timestamp + '.jsonl';
}

// Configuration
const CONFIG = {
    maxRetries: 3,
    maxConcurrency: 1,
    timeout: 30000,
    outputFile: generateOutputFilename()
};

/**
 * Data pipeline for handling scraped data
 */
class DataPipeline {
    constructor(outputFile = CONFIG.outputFile) {
        this.itemsSeen = new Set();
        this.outputFile = outputFile;
        this.writeFile = promisify(fs.appendFile);
    }

    isDuplicate(data) {
        const itemKey = data.url || JSON.stringify(data);
        if (this.itemsSeen.has(itemKey)) {
            console.warn('Duplicate item found, skipping:', String(itemKey).substring(0, 100));
            return true;
        }
        this.itemsSeen.add(itemKey);
        return false;
    }

    async addData(scrapedData) {
        if (!this.isDuplicate(scrapedData)) {
            try {
                const jsonLine = JSON.stringify(scrapedData) + '\n';
                await this.writeFile(this.outputFile, jsonLine, 'utf8');
                console.log('Saved item to', this.outputFile);
            } catch (error) {
                console.error('Error saving data:', error);
            }
        }
    }
}

/**
 * Extract structured data from HTML using Cheerio
 * @param {Object} $ - Cheerio instance
 * @param {string} sourceUrl - Source URL
 * @returns {Object|null} - Extracted data or null
 */
function extractData($, sourceUrl) {
    try {
        const makeAbsoluteURL = (urlStr) => {
            if (!urlStr) return "";
            if (urlStr.startsWith("http://") || urlStr.startsWith("https://")) return urlStr;
            if (urlStr.startsWith("//")) return "https:" + urlStr;
            const domain = "https://www.zappos.com";
            return urlStr.startsWith("/") ? domain + urlStr : domain + "/" + urlStr;
        };

        const stripHTML = (htmlStr) => htmlStr.replace(/<[^>]*>/g, ' ').trim();

        const detectCurrency = (priceText) => {
            const text = priceText.toUpperCase();
            const currencyMap = {
                "USD": "USD", "US$": "USD", "US $": "USD", "$": "USD",
                "EUR": "EUR", "€": "EUR",
                "GBP": "GBP", "£": "GBP", "GB£": "GBP",
                "JPY": "JPY", "¥": "JPY", "JP¥": "JPY",
                "CAD": "CAD", "CA$": "CAD", "C$": "CAD",
                "AUD": "AUD", "AU$": "AUD", "A$": "AUD",
                "CNY": "CNY", "CN¥": "CNY", "RMB": "CNY",
                "CHF": "CHF", "FR.": "CHF",
                "SEK": "SEK", "KR": "SEK",
                "NZD": "NZD", "NZ$": "NZD",
            };
            for (const [code, currency] of Object.entries(currencyMap)) {
                if (text.includes(code)) return currency;
            }
            return "USD";
        };

        const parseNumericPrice = (priceText) => {
            const match = priceText.match(/([\d,]+\.?\d*)/);
            if (match) {
                return parseFloat(match[1].replace(/,/g, '')) || 0;
            }
            return 0;
        };

        // Pre-parse JSON-LD
        const jsonldMap = {};
        $("script[type='application/ld+json']").each((i, el) => {
            try {
                const data = JSON.parse($(el).text());
                const items = Array.isArray(data) ? data : [data];
                items.forEach(obj => {
                    if (obj['@type'] === 'Product' && obj.offers?.url) {
                        const u = obj.offers.url;
                        jsonldMap[u] = obj;
                        jsonldMap[makeAbsoluteURL(u)] = obj;
                    }
                });
            } catch (e) {}
        });

        const products = [];
        $("#products article, .gA-z article, article.yW-z").each((i, el) => {
            const s = $(el);
            if (s.closest("aside").length > 0) return;

            const p = {};

            // 1. URL
            let href = s.find("a.aC-z").first().attr("href") || s.find("a.cC-z").first().attr("href");
            if (!href) return;
            const absoluteURL = makeAbsoluteURL(href);
            p["url"] = absoluteURL;

            // 2. Match JSON-LD
            const productJsonLD = jsonldMap[href] || jsonldMap[absoluteURL];

            // 3. Name
            let name = productJsonLD?.name || s.find("dd.eC-z").first().text();
            if (!name) {
                const fullText = s.find("a.aC-z").first().text();
                const parts = fullText.split(" - ");
                if (parts.length > 1) name = parts[1].split(". ")[0];
            }
            p["name"] = (name || "").trim();
            if (!p["name"]) return;

            // 4. Brand
            let brand = productJsonLD?.brand?.name || s.find("dd.dC-z").first().text();
            if (!brand) {
                brand = s.find("a.aC-z").first().text().split(" - ")[0];
            }
            p["brand"] = (brand || "").trim();

            // 5. ProductId
            let pid = s.attr("data-style-id") || productJsonLD?.sku;
            if (!pid) {
                const match = href.match(/\/product\/(\d+)/);
                if (match) pid = match[1];
            }
            p["productId"] = pid || "";

            // 6. Price
            let price = 0;
            if (productJsonLD?.offers?.price) {
                price = typeof productJsonLD.offers.price === 'string' 
                    ? parseNumericPrice(productJsonLD.offers.price) 
                    : productJsonLD.offers.price;
            }
            if (price === 0) {
                const priceText = s.find("dd span._Y-z").first().text() || s.find("dd span").first().text();
                price = parseNumericPrice(priceText);
            }
            p["price"] = price;
            p["currency"] = detectCurrency(s.find("dd").text());

            // 7. PreDiscountPrice
            let oldPriceText = s.find("span.cZ-z").first().text();
            if (!oldPriceText) {
                const descText = s.find("a.aC-z").first().text();
                const msrpMatch = descText.match(/MSRP\s*\$?(\d+[\d,.]*)/);
                if (msrpMatch) oldPriceText = msrpMatch[1];
            }
            const preDiscount = parseNumericPrice(oldPriceText);
            p["preDiscountPrice"] = preDiscount > price ? preDiscount : null;

            // 8. Availability
            p["availability"] = "in_stock";
            if (productJsonLD?.offers?.availability?.includes("OutOfStock")) {
                p["availability"] = "out_of_stock";
            }

            // 9. Images
            const imgs = [];
            const seenImages = new Set();
            if (productJsonLD?.image) {
                const abs = makeAbsoluteURL(productJsonLD.image);
                imgs.push({ url: abs, altText: p["name"] });
                seenImages.add(abs);
            }
            s.find("figure img").each((j, imgEl) => {
                const isel = $(imgEl);
                const src = isel.attr("src") || isel.attr("data-src");
                if (src) {
                    const abs = makeAbsoluteURL(src);
                    if (!seenImages.has(abs)) {
                        imgs.push({ url: abs, altText: (isel.attr("alt") || "").trim() });
                        seenImages.add(abs);
                    }
                }
            });
            p["images"] = imgs;

            // 10. AggregateRating
            let ratingVal = 0;
            let reviewCount = 0;

            s.find("a").each((idx, aEl) => {
                const txt = $(aEl).text();
                const ratingRegex = /(?:^|\s)(\d+(?:\.\d+)?)\s+out\s+of\s+5\s+stars/g;
                let m;
                while ((m = ratingRegex.exec(txt)) !== null) {
                    const val = parseFloat(m[1]);
                    if (val > 0) {
                        if (val % 1 !== 0) { ratingVal = val; break; }
                        if (ratingVal === 0) ratingVal = val;
                    }
                }
            });

            if (productJsonLD?.aggregateRating) {
                const ar = productJsonLD.aggregateRating;
                if (ratingVal === 0) ratingVal = parseFloat(ar.ratingValue) || 0;
                reviewCount = parseInt(ar.reviewCount) || 0;
            }

            if (ratingVal === 0) ratingVal = parseFloat(s.find("[data-star-rating]").attr("data-star-rating")) || 0;
            if (reviewCount === 0) {
                const revMatch = s.find(".WC-z").text().match(/\((\d+)\)/);
                if (revMatch) reviewCount = parseInt(revMatch[1]);
            }

            p["aggregateRating"] = (ratingVal > 0 || reviewCount > 0) ? {
                ratingValue: ratingVal,
                reviewCount: reviewCount,
                bestRating: 5,
                worstRating: null
            } : null;

            // 11. Boilerplate
            p["description"] = "";
            p["seller"] = { name: "Zappos", rating: null, url: "https://www.zappos.com" };
            p["features"] = [];
            p["specifications"] = [];
            p["reviews"] = [];
            p["videos"] = [];
            p["serialNumbers"] = pid ? [{ type: "SKU", value: pid }] : [];

            if (p["name"] && p["price"] > 0) products.push(p);
        });

        // Pagination
        const pagination = {
            currentPage: 1,
            hasNextPage: $("a[rel='next']").length > 0,
            hasPreviousPage: false,
            nextPageUrl: makeAbsoluteURL($("a[rel='next']").attr("href")),
            previousPageUrl: null,
            totalPages: 1
        };
        const totalPagesText = $(".Gn-z").text();
        const totalPagesMatch = totalPagesText.match(/of (\d+)/);
        if (totalPagesMatch) pagination.totalPages = parseInt(totalPagesMatch[1]);

        // Recommendations
        const recos = [];
        $("aside article.yW-z").each((i, el) => {
            const s = $(el);
            const link = s.find("a.aC-z").first();
            const text = link.text();
            recos.push({
                name: stripHTML(text),
                url: makeAbsoluteURL(link.attr("href")),
                imageUrl: makeAbsoluteURL(s.find("img").first().attr("src")),
                price: parseNumericPrice(text),
                currency: detectCurrency(text)
            });
        });

        const resultsText = $(".body-xs-subtle").first().text();
        const totalResultsMatch = resultsText.match(/(\d+) items/);

        return {
            breadcrumbs: null,
            pagination,
            products,
            recommendations: { relatedProducts: recos },
            relatedSearches: [],
            searchMetadata: {
                query: $("input#searchAll").val() || "",
                totalResults: totalResultsMatch ? parseInt(totalResultsMatch[1]) : 0,
                resultsDisplayed: products.length,
                searchType: "keyword",
                searchUrl: ""
            },
            sponsoredProducts: []
        };
    } catch (error) {
        console.error('Error extracting data from', sourceUrl, ':', error);
        return null;
    }
}

/**
 * Create axios instance with proper configuration
 */
function createAxiosInstance() {
    return axios.create({
        timeout: CONFIG.timeout,
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });
}

/**
 * Scrape a single page with retry logic
 * @param {string} url - URL to scrape
 * @param {DataPipeline} pipeline - Data pipeline instance
 * @param {number} retries - Number of retries
 */
async function scrapePage(url, pipeline, retries = CONFIG.maxRetries) {
    const axiosInstance = createAxiosInstance();
    
    const payload = {
        api_key: API_KEY,
        url: url,
        optimize_request: true 
    };

    let success = false;
    let attempts = 0;

    while (attempts <= retries && !success) {
        try {
            const proxyUrl = 'https://proxy.scrapeops.io/v1/?' + new URLSearchParams(payload);
            const response = await axiosInstance.get(proxyUrl);

            if (response.status === 200) {
                const $ = cheerio.load(response.data);
                const scrapedData = extractData($, url);
                
                if (scrapedData) {
                    await pipeline.addData(scrapedData);
                    success = true;
                    console.log('Successfully scraped:', url);
                } else {
                    console.warn('No data extracted from:', url);
                }
            } else {
                console.warn('Request failed for', url, 'with status', response.status);
            }
        } catch (error) {
            console.error('Exception scraping', url, ':', error.message);
            if (attempts < retries) {
                const delay = Math.pow(2, attempts) * 1000;
                console.log('Retrying in', delay, 'ms...');
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        } finally {
            attempts++;
        }
    }

    if (!success) {
        console.error('Failed to scrape', url, 'after', retries, 'retries');
    }
}

/**
 * Scrape multiple URLs concurrently
 */
async function concurrentScraping(urls, maxConcurrency = CONFIG.maxConcurrency, maxRetries = CONFIG.maxRetries, outputFile = CONFIG.outputFile) {
    const pipeline = new DataPipeline(outputFile);
    for (let i = 0; i < urls.length; i += maxConcurrency) {
        const batch = urls.slice(i, i + maxConcurrency);
        const promises = batch.map(url => scrapePage(url, pipeline, maxRetries));
        try {
            await Promise.all(promises);
            console.log('Completed batch', Math.floor(i / maxConcurrency) + 1, 'of', Math.ceil(urls.length / maxConcurrency));
        } catch (error) {
            console.error('Error in batch processing:', error);
        }
    }
}

/**
 * Main execution function
 */
async function main() {
    const urls = [
        'https://www.zappos.com/search?term=kids%20shoes',
    ];

    console.log('Starting concurrent scraping with NodeJS Cheerio & Axios...');
    console.log('URLs to scrape:', urls.length);
    console.log('Max concurrency:', CONFIG.maxConcurrency);
    console.log('Output file:', CONFIG.outputFile);

    try {
        await concurrentScraping(urls, CONFIG.maxConcurrency, CONFIG.maxRetries, CONFIG.outputFile);
        console.log('Scraping completed successfully!');
    } catch (error) {
        console.error('Scraping failed:', error);
        process.exit(1);
    }
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = { extractData, scrapePage, concurrentScraping, DataPipeline };