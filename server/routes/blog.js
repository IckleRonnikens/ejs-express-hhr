const express = require('express');
const router = express.Router();

module.exports = (param) => {

    const { blogService } = param;

    router.get('/', async(req, res, next) => {
        const bloglist = await blogService.getList();
        return res.render('blog', {page: 'Blog',  bloglist});

    });

    router.get('/:name', async(req, res, next) => {

        try {
            const promises = []; 
            promises.push(blogService.getBlogPost(req.params.name)); 
            const result = await Promise.all(promises) 
            console.log(result[0])
            if(!result[0]){
                return next();
            }

            return res.render('blogPost', {
                page: req.params.name, 
                blogPost: result[0],
                artworks: result[1],
            });
        }catch (err){
            return next(err);
        }
        
    });

    return router; 
};

