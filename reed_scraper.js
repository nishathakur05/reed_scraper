import { CheerioCrawler, ProxyConfiguration, Dataset } from 'crawlee';

const base_url = 'https://www.reed.co.uk';

const proxyConfiguration = new ProxyConfiguration({
    proxyUrls: [
        'http://fkgwqrpo:abusqmysas7n@142.111.67.146:5611',
        'http://fkgwqrpo:abusqmysas7n@191.96.254.138:6185'
    ],
});

// Extract job details from a detail page
function extractJobData($, request) {
    const detail_url = request.url;
    const title = $('[data-qa="job-title"]').first().text().trim();
    const salary = $('[data-qa="job-metadata-salary"]').first().text().trim();
    const location = $('[data-qa="job-metadata-location"]').first().text().trim();

    // Split contract type and job type
    const contract_type_and_job_type = $('.list-group-item~ .list-group-item+ .index-module_jobMetadata__item__xWXZK')
        .first()
        .text()
        .trim();

    const parts = contract_type_and_job_type.split(',');

    const contract_type = parts[0]
        ? parts[0].replace(/[^a-zA-Z-]/g, '').trim()
        : 'Not Specified';

    const job_type = parts[1]
        ? parts[1].trim()
        : 'Not Specified';

    return {
        detail_url,
        title,
        salary,
        location,
        contract_type,
        job_type,
    };
}

const crawler = new CheerioCrawler({
    // Webshare Proxy to not get blocked
    proxyConfiguration,

    // Process one request at a time
    maxRequestRetries: 5,
    minConcurrency: 1,
    maxConcurrency: 5,

    async requestHandler({ $, request, enqueueLinks, log }) {

        // Collect job links from the listing page
        const links = $('.index-module_jobTitle__702ZU')
            .map((i, el) => base_url + $(el).attr('href'))
            .get();

        if (links.length > 0) {
            await enqueueLinks({
                urls: links,
                label: 'DETAIL',
            });
        }

        // Queue the next listing page
        const nextPageLink = $('.next').attr('href');

        if (nextPageLink) {
            await enqueueLinks({
                urls: [base_url + nextPageLink],
                label: 'LISTING',
            });
        }

        // Extract data from job detail pages
        if (request.label === 'DETAIL') {
            const dataPayload = extractJobData($, request);

            // Save the extracted data
            await Dataset.pushData(dataPayload);

            log.info(`Saved data for job: ${dataPayload.title}`);
        }
    },
});

// Start crawling from the first listing page
await crawler.run([
    {
        url: 'https://www.reed.co.uk/jobs/data-analyst-jobs',
        label: 'LISTING',
    },
]);

// Export the collected data
await crawler.exportData('./result.csv');