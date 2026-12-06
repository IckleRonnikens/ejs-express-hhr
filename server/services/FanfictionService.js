const fs = require('fs'); 
const util = require('util');


const readFile = util.promisify(fs.readFile)

class FanfictionService {
    constructor(datafile){

        this.datafile = datafile;
    }
    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).fanfiction;
    }

    async getList(){
        const data = await this.getData();
        return data.map((fanfiction) => {
            return {};
        });
    }


}

module.exports = FanfictionService;