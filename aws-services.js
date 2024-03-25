import AWS from 'aws-sdk';

AWS.config.update({
  accessKeyId: "AKIASTEZ2Q7PQH6HY62F",
  secretAccessKey: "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",
  region: "us-east-1",
});

const textract = new AWS.Textract();
export default textract