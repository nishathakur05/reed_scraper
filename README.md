# Reed.co.uk Job Scraper

This project scrapes Data Analyst job listings from Reed.co.uk using **Node.js** and **Crawlee**. The scraper collects job details from listing pages, follows pagination, extracts data from each job page, and exports the results to a CSV file.

## Extracted Fields

* Job Title
* Salary
* Location
* Contract Type
* Job Type
* Job URL

## Tech Stack

* Node.js
* Crawlee
* Cheerio

## Why Crawlee?

The original implementation was attempted using **Python Scrapy**. However, Scrapy was unable to scrape the target website successfully. Multiple approaches were tested, including configuring HTTP proxies through **Webshare**, but the requests were still unsuccessful.

To complete the assignment, the implementation was rewritten using **Node.js** and **Crawlee**. Crawlee was able to crawl the listing pages, follow pagination, access job detail pages, and extract the required information successfully.

## Running the Project

Install dependencies:

```bash
npm install crawlee
```

Run the scraper:

```bash
node reed_scraper.js
```

## Output

After the crawl completes, the extracted data is exported to:

```
result.csv
```

## Notes

* Pagination is handled automatically by following the **Next** page link.
* Job detail pages are queued from each listing page before extracting the required fields.
* The crawler is configured to process one request at a time.
* A Webshare proxy can be configured through Crawlee if required.
