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

        if (!query) {
            return res.render('search/index', {
                page: 'Search',
                query: '',
                results: []
            });
        }

        const results = [];

        try {

            const writers = await writersService.getList();

            writers.forEach(writer => {
                if (
                    writer.name.toLowerCase().includes(query) ||
                    (writer.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Writer',
                        title: writer.name,
                        excerpt: writer.description,
                        url: `/writers/${writer.shortname}`
                    });
                }
            });

            const artists = await artistsService.getList();

            artists.forEach(artist => {
                if (
                    artist.name.toLowerCase().includes(query) ||
                    (artist.description || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Artist',
                        title: artist.name,
                        excerpt: artists.description,
                        url: `/artists/${artist.shortname}`
                    });
                }
            });

            const blogs = await blogService.getList();

            blogs.forEach(blog => {
                if (
                    blog.title.toLowerCase().includes(query) ||
                    (blog.body || '').toLowerCase().includes(query)
                ) {
                    results.push({
                        type: 'Blog Post',
                        title: blog.title,
                        excerpt: blog.description,
                        url: `/blog/${blog.shortname}`
                    });
                }
            });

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