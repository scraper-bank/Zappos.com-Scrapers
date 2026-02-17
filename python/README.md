# Zappos Scrapers - Python

[![Python](https://img.shields.io/badge/Python-3.7+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
[![ScrapeOps](https://img.shields.io/badge/ScrapeOps-Integrated-orange.svg)](https://scrapeops.io)

Comprehensive Python-based web scrapers for Zappos.com using BeautifulSoup, Playwright, and Selenium to extract product data, search results, and category listings.

This repository provides a robust suite of Python scrapers designed to extract high-quality data from Zappos. Utilizing industry-standard frameworks like BeautifulSoup for speed and Playwright or Selenium for JavaScript-heavy interactions, these tools allow you to programmatically collect product details, pricing, and search rankings. Whether you need a lightweight HTTP-based solution or full browser automation, these scrapers are optimized for performance and reliability.

## 📊 What Data You Can Scrape

These Python scrapers extract data from Zappos.com:

- **Product Data**: Extract detailed information from individual product pages, including names, brands, prices, SKUs, descriptions, and specifications.
- **Product Search**: Scrape search engine results pages (SERPs) to track keyword rankings, product thumbnails, and basic pricing info.
- **Product Category**: Collect all products listed within specific department or category pages to monitor inventory and catalog changes.

## 📁 Scraper Structure

Each scraper type in the Zappos repository follows this structure:

```
{framework}/
├── product_data/
│   ├── scraper/
│   │   └── zappos_scraper_product_v1.py
│   ├── example/
│   │   └── product.json
│   └── README.md
├── product_search/
│   ├── scraper/
│   │   └── zappos_scraper_product_search_v1.py
│   ├── example/
│   │   └── product_search.json
│   └── README.md
├── product_category/
│   ├── scraper/
│   │   └── zappos_scraper_product_category_v1.py
│   ├── example/
│   │   └── product_category.json
│   └── README.md
├── reviews/          # Coming soon
└── sellers/          # Coming soon
```

Each scraper directory contains:
- `scraper/` - Implementation files
- `example/` - Sample JSON output files
- `README.md` - Detailed documentation for that scraper

## 🚀 Features

- **Multiple Framework Support**: BeautifulSoup, Playwright, Selenium
- **Production-Ready**: Battle-tested scrapers with error handling and retry logic
- **Anti-Bot Protection**: Optional ScrapeOps support that may help with proxy rotation and request optimization
- **Comprehensive Data Extraction**: Product data, search results, and category listings
- **JSONL Output Format**: Efficient, line-by-line JSON output for easy processing
- **Well-Documented**: Detailed READMEs for each scraper with examples and troubleshooting
- **Active Maintenance**: Regular updates to handle Zappos's changing HTML structure

## 📋 Requirements

- **Python**: Python 3.7 or higher
- **pip**: pip
- **ScrapeOps API Key**: Free tier available at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)
- **Virtual Environment** (recommended): For dependency isolation

## 🎯 Quick Start

1. **Choose a framework** based on your needs (see comparison below)
2. **Navigate to the framework directory** and follow its README for setup
3. **Get your ScrapeOps API key** from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

For framework-specific setup and usage, see:
- [BeautifulSoup](./BeautifulSoup/README.md)
- [Playwright](./playwright/README.md)
- [Selenium](./selenium/README.md)

## 📚 Supported Frameworks

| Framework | Type | Best For | Performance | Complexity | JavaScript Support |
|-----------|------|----------|-------------|------------|-------------------|
| BeautifulSoup | HTTP Library | Static HTML, Speed | Very Fast | Easy | No |
| Playwright | Browser | Modern SPAs, Reliability | Medium | Medium | Yes |
| Selenium | Browser | Legacy support, UI Testing | Slow | Medium | Yes |

### Framework Documentation

- **BeautifulSoup**: [README](./BeautifulSoup/README.md) | [Official Docs](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)
- **Playwright**: [README](./playwright/README.md) | [Official Docs](https://playwright.dev/)
- **Selenium**: [README](./selenium/README.md) | [Official Docs](https://www.selenium.dev/documentation/)

## 🛡️ Anti-Bot Protection

All scrapers can integrate with **ScrapeOps** to help handle Zappos's anti-bot measures:

- **Proxy Rotation**: May help distribute requests across multiple IP addresses
- **Request Header Optimization**: May optimize headers to reduce detection
- **Rate Limiting Management**: Built-in rate limiting and retry logic

**Note**: Anti-bot measures vary by site and may change over time. CAPTCHA challenges may occur and cannot be guaranteed to be resolved automatically. Using proxies and browser automation can help reduce blocking, but effectiveness depends on the target site's specific anti-bot measures.

**Free Tier Available**: ScrapeOps offers a generous free tier perfect for testing and small-scale scraping.

Get your API key at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

## 📦 Output Format

All scrapers output data in **JSONL format** (one JSON object per line):

- **Efficient**: Each line is a complete JSON object
- **Streamable**: Process line-by-line without loading entire file
- **Database-Friendly**: Easy to import into databases
- **Large Dataset Support**: Handles millions of records efficiently

Example output file: `zappos_com_product_page_scraper_data_20260114_120000.jsonl`

## 🤔 Choosing the Right Framework

Choosing the right framework depends on your specific requirements for Zappos:

- **Use BeautifulSoup** if you need high-speed extraction and Zappos is serving static HTML. It is the most resource-efficient method and easiest to scale for millions of pages, but it cannot execute JavaScript.
- **Use Playwright** if Zappos implements dynamic content loading (e.g., infinite scroll or price updates via JS). It is faster and more modern than Selenium, offering better "headless" browser stability.
- **Use Selenium** if you have existing infrastructure built around it or need to simulate complex user interactions that require a more mature, legacy-supported ecosystem.
- **Performance vs. Complexity**: HTTP-based scrapers (BeautifulSoup) are significantly faster but require more manual header management. Browser-based scrapers (Playwright/Selenium) handle headers and cookies more naturally but consume much more CPU and RAM.

## ⚠️ Common Issues & Solutions

- **Installation Problems**: Ensure you are using a virtual environment (`python -m venv venv`). For Playwright, remember to run `playwright install` after installing the pip package.
- **Dependency Conflicts**: Check that your `pip` version is up to date. Use the provided `requirements.txt` in each framework folder to ensure compatible versions.
- **Anti-bot Blocking**: Zappos may block requests that look like bots. Integrate the ScrapeOps Proxy SDK and use realistic User-Agents to mitigate this.
- **Selector Changes**: E-commerce sites frequently update their CSS classes. If data returns as `null`, use the `example/` folder to compare current HTML against the scraper's selectors.
- **Browser Automation Challenges**: If using Selenium or Playwright, ensure your system has enough memory. Headless mode is recommended for production to save resources.

## 🔗 Alternative Implementations

This repository also provides Node.js implementations:

- [Node.js Scrapers](../node/README.md)

## 📖 Best Practices

1. **Use Virtual Environments**: Isolate dependencies per project
2. **Respect Rate Limits**: Use appropriate delays and concurrency settings
3. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
4. **Handle Errors Gracefully**: Implement proper error handling and logging
5. **Validate URLs**: Ensure URLs are valid Zappos pages before scraping
6. **Update Selectors Regularly**: Zappos may change HTML structure
7. **Test Regularly**: Test scrapers regularly to catch breaking changes early
8. **Handle Missing Data**: Some products may not have all fields; handle null values appropriately
9. **Browser Management**: For browser automation, ensure proper cleanup and resource management
10. **Use JSONL Format**: Efficient for large datasets and streaming processing

## 📚 Resources & Documentation

### Framework Documentation
- **BeautifulSoup**: [Official Docs](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)
- **Playwright**: [Official Docs](https://playwright.dev/python/docs/intro)
- **Selenium**: [Official Docs](https://www.selenium.dev/documentation/)

### External Resources
- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Python Documentation**: https://docs.python.org/3/

### Project Resources
- **Root README**: [../README.md](../README.md) - Overview of all implementations
- **Framework READMEs**: See individual framework directories for specific guides
- **Scraper READMEs**: See individual scraper directories for detailed documentation

## ⚖️ License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using these scrapers.

See [LICENSE](../LICENSE) for full license details.

## ⚠️ Disclaimer

This software is provided for educational and commercial purposes. Users are responsible for ensuring their use complies with:

- Zappos's Terms of Service
- Zappos's robots.txt
- Applicable laws and regulations
- Rate limiting and respectful scraping practices

The authors and contributors are not responsible for any misuse of this software.