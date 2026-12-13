const fs = require('fs'); 
const util = require('util'); 

const readFile = util.promisify(fs.readFile)

class QuotesService {

    constructor(datafile){

        this.datafile = datafile;
    }

    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).quotes;
    }

    async getNames(){
        const data = await this.getData();
        return data.map((quotes) => {
            return {name:quotes.name, shortname: quotes.shortname};
        });

    }

    async getList(){
        const data = await this.getData();
        return data.map((quotes) => {
            return {name:quotes.name, shortname: quotes.shortname, title: quotes.title, summary: quotes.summary};
        });
    }

    async getListShort(){
        const data = await this.getData();
        return data.map((quotes) => {
            return {name:quotes.name, shortname: quotes.shortname, title: quotes.title};
        });
    }

    async getQuotes(shortname){
        const data = await this.getData();
        const quotes = data.find((quotes)=> {
            return quotes.shortname === shortname;
        });
        if(!quotes) return null;

        return {
            title: quotes.title,
            name: quotes.name,
            shortname: quotes.shortname,
            description: quotes.description,
        }
    }

    async getQuotesForQuotes(shortname){
        const data = await this.getData();
        const quotes = data.find((quotes) => {
            return quotes.shortname === shortname;
        });

        if(!quotes || !quotes.quotes) return null; 
        return quotes.quotes; 
    }

    async getAllQuotes(){

        const data = await this.getData();
        const quotes = data.map((quotes) => {
            return quotes.quotes;
        });

        var allQuotes = [];

        quotes.forEach(function(element) {
            allQuotes.push(...element);
        });
        
        return allQuotes;
    }
}

module.exports = QuotesService;