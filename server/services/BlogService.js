const fs = require('fs'); 
const util = require('util');


const readFile = util.promisify(fs.readFile)

class BlogService {
    constructor(datafile){

        this.datafile = datafile;
    }
    async getData(){
        const data = await readFile(this.datafile, 'utf8');
        if(!data) {
            return [];
        }
        return JSON.parse(data).blog;
    }

    async getList(){
        const data = await this.getData();
        return data.map((blog) => {
            return {second: blog.second, third: blog.third, shortname: blog.shortname, title: blog.title, summary: blog.summary, image: blog.image, genre: blog.genre, developer: blog.developer, publisher: blog.publisher, releasedate: blog.releasedate, rating: blog.rating};
        });
    }

    async getBlogPost(shortname){
        const data = await this.getData();
        const blog = data.find((blog)=> {
            return blog.shortname === shortname;
        });
        if(!blog) return null;

        return {
            title: blog.title,
            second: blog.second,
            third: blog.third,
            shortname: blog.shortname,
            description: blog.description,
            image: blog.image,
            genre: blog.genre, 
            developer: blog.developer, 
            publisher: blog.publisher, 
            releasedate: blog.releasedate,
            rating: blog.rating
        }
    }
}

module.exports = BlogService;