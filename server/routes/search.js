const express = require('express');
const router = express.Router();

module.exports = (param) => {

    const {
        writersService,
        artistsService,
        blogService,
        quotesService,
        fanfictionService,
        fanartService
    } = param;

    router.get('/', async (req, res, next) => {

        const query = (req.query.q || '').trim().toLowerCase();
        const showAll = !query;

        const results = [];

        try {

            // Writers
            const writers = await writersService.getList();

            writers.forEach(writer => {
                if (
                    showAll ||
                    writer.name.toLowerCase().includes(query) ||
                    (writer.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Writer',
                        title: writer.name,
                        excerpt: writer.description || '',
                        url: `/writers/${writer.shortname}`
                    });
                }
            });

            // Artists
            const artists = await artistsService.getList();

            artists.forEach(artist => {
                if (
                    showAll ||
                    artist.name.toLowerCase().includes(query) ||
                    (artist.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Artist',
                        title: artist.name,
                        excerpt: artist.description || '',
                        url: `/artists/${artist.shortname}`
                    });
                }
            });

            // Blog Posts
            const blogs = await blogService.getList();

            blogs.forEach(blog => {
                if (
                    showAll ||
                    (blog.title || '').toLowerCase().includes(query) ||
                    (blog.body || '').toLowerCase().includes(query) ||
                    (blog.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Blog Post',
                        title: blog.title,
                        excerpt: blog.description || '',
                        url: `/blog/${blog.shortname}`
                    });
                }
            });

            // Fanfiction
            const fanfiction = await fanfictionService.getList();

            fanfiction.forEach(story => {
                if (
                    showAll ||
                    (story.title || '').toLowerCase().includes(query) ||
                    (story.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Fanfiction',
                        title: story.title,
                        excerpt: story.description || '',
                        url: `/fanfiction/${story.shortname}`
                    });
                }
            });

            // Fanart
            const fanart = await fanartService.getList();

            fanart.forEach(art => {
                if (
                    showAll ||
                    (art.title || '').toLowerCase().includes(query) ||
                    (art.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Fanart',
                        title: art.title,
                        excerpt: art.description || '',
                        url: `/fanart/${art.shortname}`
                    });
                }
            });

            // Quotes (optional)
            if (quotesService?.getList) {

                const quotes = await quotesService.getList();

                quotes.forEach(quote => {
                    const quoteText = quote.quote || quote.text || '';

                    if (
                        showAll ||
                        quoteText.toLowerCase().includes(query)
                    ) {
                        results.push({
                            type: 'Quotes',
                            title: quoteText.substring(0, 80),
                            excerpt: quoteText,
                            url: '/quotes'
                        });
                    }
                });
            }

            return res.render('search/index', {
                page: 'Search',
                query,
                results
            });

        } catch (err) {
            return next(err);
        }
    });

    return router;
};