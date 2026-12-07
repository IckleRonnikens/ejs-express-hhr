const express = require('express');
const router = express.Router();

module.exports = (param) => {

    const { faqService } = param;

    router.get('/', async(req, res, next) => {
        const faqlist = await faqService.getList();
        return res.render('faq', {page: 'Faq', faqlist});

    });

    return router; 
};

