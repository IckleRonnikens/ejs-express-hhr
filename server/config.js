const path = require('path');
module.exports = {
    development: {
        sitename: 'Harry and Hermione [Development]',
        data: {
            about: path.join(__dirname, 'data/about.json'),
            blog: path.join(__dirname, 'data/blog.json'),

            fanart: path.join(__dirname, 'data/fanart.json'),
            artists: path.join(__dirname, 'data/artists.json'),
            gallery: path.join(__dirname, 'data/gallery.json'),

            fanfiction: path.join(__dirname, 'data/fanfiction.json'),
            writers: path.join(__dirname, 'data/writers.json'),
            archives: path.join(__dirname, 'data/archives.json'),

            faq: path.join(__dirname, 'data/faq.json'),
            feedback: path.join(__dirname, 'data/feedback.json'),
            quotes: path.join(__dirname, 'data/quotes.json')
        }

    },
    production: {
        sitename: 'Harry and Hermione',
        data: {
            about: path.join(__dirname, 'data/about.json'),
            blog: path.join(__dirname, 'data/blog.json'),
            
            fanart: path.join(__dirname, 'data/fanart.json'),
            artists: path.join(__dirname, 'data/artists.json'),
            gallery: path.join(__dirname, 'data/gallery.json'),


            fanfiction: path.join(__dirname, 'data/fanfiction.json'),
            writers: path.join(__dirname, 'data/writers.json'),
            archives: path.join(__dirname, 'data/archives.json'),

            faq: path.join(__dirname, 'data/faq.json'),
            feedback: path.join(__dirname, 'data/feedback.json'),
            quotes: path.join(__dirname, 'data/quotes.json')
        }
    }
}