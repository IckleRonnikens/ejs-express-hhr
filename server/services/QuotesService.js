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
            return {
            title: quotes.title,
            name: quotes.name,
            shortname: quotes.shortname,
            summary: quotes.summary,
            description: quotes.description,
            };
        });

    }

    async getList(){
        const data = await this.getData();
        return data.map((quotes) => {
            return {
            title: quotes.title,
            name: quotes.name,
            shortname: quotes.shortname,
            summary: quotes.summary,
            description: quotes.description,
            };
        });
    }

    async getListShort(){
        const data = await this.getData();
        return data.map((quotes) => {
            return {
            title: quotes.title,
            name: quotes.name,
            shortname: quotes.shortname,
            summary: quotes.summary,
            description: quotes.description,
            };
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
            summary: quotes.summary,
            description: quotes.description,
        }
    }

    async getTextForQuotes(shortname){
        const data = await this.getData();
        const quotes = data.find((quotes) => {
            return quotes.shortname === shortname;
        });

        if(!quotes || !quotes.text) return null; 
        return quotes.text; 
    }

    async getAllText(){

        const data = await this.getData();
        const text = data.map((quotes) => {
            return quotes.text;
        });

        var allText = [];

        text.forEach(function(element) {
            allText.push(...element);
        });
        
        return allText;
    }
}

module.exports = QuotesService;