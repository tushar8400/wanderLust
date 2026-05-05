class ExpressError extends Error {
         constructer(statusCode , message) {
            this.statusCode = statusCode;
            this.message = message;
         }
}


module.exports = ExpressError;