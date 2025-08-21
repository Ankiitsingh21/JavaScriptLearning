//this code should be run on aws console or the aws lamda cli 


exports.handler = async (event) => { 
        const response = { 
            statusCode: 200, 
            body: JSON.stringify('Hello, Serverless World!'), 
        };
        return response; // Returning the response 
};