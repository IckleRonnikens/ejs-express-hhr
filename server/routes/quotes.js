const express = require('express');
const router = express.Router();

module.exports = (param) => {
    const { quotesService } = param;

    router.get('/', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/index', {
            page: 'Quotes',
            quoteslist
        });
    });

 
    router.get('/:name', async(req, res, next) => {

        try {
            const promises = []; 
            promises.push(quotesService.getQuotes(req.params.name)); 
            promises.push(quotesService.getQuotesForQuotes(req.params.name)); 
            const result = await Promise.all(promises) 

            if(!result[0]){
                return next();
            }

            return res.render('quotes/quotesDetails', {
                page: req.params.name, 
                quotes: result[0],
                quotes: result[1],
            });
        }catch (err){
            return next(err);
        }
        
    });

    return router; 
};

