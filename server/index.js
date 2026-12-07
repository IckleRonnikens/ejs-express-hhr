const express = require('express'); 
const path = require('path');
const bodyParser = require('body-parser');


const createErrors = require('http-errors');
const routes = require('./routes/routes');
const configs = require('./config'); 

const AboutService = require('./services/AboutService'); 
const BlogService = require('./services/BlogService'); 

const FanartService = require('./services/FanartService');  
const ArtistsService = require('./services/ArtistsService');  
const GalleryService = require('./services/GalleryService');

const FanfictionService = require('./services/FanfictionService');
const WritersService = require('./services/WritersService');  
const ArchivesService = require('./services/ArchivesService');  

const FaqService = require('./services/FaqService');  
const FeedbackService = require('./services/FeedbackService');  

const QuotesService = require('./services/QuotesService');  



const app = express(); 
const config = configs[app.get('env')]; 


const aboutService = new AboutService(config.data.about); 
const blogService = new BlogService(config.data.blog); 

const fanartService = new FanartService(config.data.fanart); 
const artistsService = new ArtistsService(config.data.artists); 
const galleryService = new GalleryService(config.data.gallery); 


const fanfictionService = new FanfictionService(config.data.fanfiction); 
const writersService = new WritersService(config.data.writers); 
const archivesService = new ArchivesService(config.data.archives); 

const faqService = new FaqService(config.data.faq); 
const feedbackService = new FeedbackService(config.data.feedback); 

const quotesService = new QuotesService(config.data.quotes); 


app.set('view engine', 'ejs');
if(app.get('env') === 'development'){
    app.locals.pretty = true;
}

app.set('views', path.join(__dirname, './views'));
app.use(express.static('public'))

app.use(bodyParser.urlencoded({extended: true}));

app.get('/favicon.ico', (req, res, next) => {
    return res.sendStatus(204); 
});

app.use(async (req, res, next) => {
    try {
        const names = await writersService.getNames();
        res.locals.writersNames = names;
        return next();
    }catch(err){
        return next(err);
    }
});

app.use('/', routes({
    aboutService: aboutService,
    blogService: blogService,
    fanartService: fanartService,
    artistsService: artistsService,
    galleryService: galleryService,
    fanfictionService: fanfictionService,
    writersService: writersService,
    archivesService: archivesService,
    faqService: faqService,
    feedbackService: feedbackService,
    quotesService: quotesService
}));



app.use((req, res, next) => {
    return next(createErrors(404, 'File not found'))
});

app.use((err, req, res, next) => {
    res.locals.message = err.message;
    const status = err.status || 500;
    res.locals.status = status;
    res.locals.error = req.app.get('env') === "development" ? err : {};
    res.status(status);
    return res.render('error');
});

// app.listen(process.env.PORT) // Listens to the PORT environment - this is for deployment mode only
// Listens on port 3000
app.listen(3001) 

module.export = app; // Exports the app instance so that it can be accessed by other scripts


