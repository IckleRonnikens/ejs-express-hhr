const express = require('express');
const router = express.Router();

module.exports = (param) => {

    const {
        writersService,
        artistsService,
        blogService,
        fanfictionService,
        fanartService
    } = param;

    router.get('/', async (req, res, next) => {

        try {

            const content = [];

            const writers = await writersService.getList();

            writers.forEach(writer => {
                content.push({
                    type: 'Writer',
                    title: writer.name,
                    description: writer.description || '',
                    url: `/writers/${writer.shortname}`
                });
            });

            const artists = await artistsService.getList();

            artists.forEach(artist => {
                content.push({
                    type: 'Artist',
                    title: artist.name,
                    description: artist.description || '',
                    url: `/artists/${artist.shortname}`
                });
            });

            const blogs = await blogService.getList();

            blogs.forEach(blog => {
                content.push({
                    type: 'Blog Post',
                    title: blog.title,
                    description: blog.description || '',
                    url: `/blog/${blog.shortname}`
                });
            });

            const fanfiction = await fanfictionService.getList();

            fanfiction.forEach(story => {
                content.push({
                    type: 'Fanfiction',
                    title: story.title,
                    description: story.description || '',
                    url: `/fanfiction/${story.shortname}`
                });
            });

            const fanart = await fanartService.getList();

            fanart.forEach(art => {
                content.push({
                    type: 'Fanart',
                    title: art.title,
                    description: art.description || '',
                    url: `/fanart/${art.shortname}`
                });
            });

            res.json(content);

        } catch (err) {
            next(err);
        }

    });

    return router;
};