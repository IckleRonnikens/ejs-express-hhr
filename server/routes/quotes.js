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

    router.get('/philosophers-stone', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/philosophers-stone/index', {
            page: 'Philosophers Stone',
            quoteslist
        });
    });

    router.get('/chamber-of-secrets', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/chamber-of-secrets/index', {
            page: 'Chamber of Secrets',
            quoteslist
        });
    });

    router.get('/prisoner-of-azkaban', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/prisoner-of-azkaban/index', {
            page: 'Prisoner of Azkaban',
            quoteslist
        });
    });

    router.get('/goblet-of-fire', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/goblet-of-fire/index', {
            page: 'Goblet of Fire',
            quoteslist
        });
    });

    router.get('/order-of-the-phoenix', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/order-of-the-phoenix/index', {
            page: 'Order of the Phoenix',
            quoteslist
        });
    });

    router.get('/half-blood-prince', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/half-blood-prince/index', {
            page: 'Half-Blood Prince',
            quoteslist
        });
    });

    router.get('/deathly-hallows', async (req, res, next) => {
        const quoteslist = await quotesService.getList();

        return res.render('quotes/deathly-hallows/index', {
            page: 'Deathly Hallows',
            quoteslist
        });
    });


    return router;
};