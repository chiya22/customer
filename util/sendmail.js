const { Resend } = require("resend");

const logger = require("./logger");

const resend = new Resend(process.env.RESEND_API_KEY);

const send = (title, content) => {
  resend.emails
    .send({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      subject: title,
      text: content,
    })
    .then(({ error }) => {
      if (error) {
        logger.info(`[err]${JSON.stringify(error)}`);
      }
    })
    .catch((err) => {
      logger.info(`[err]${err}`);
    });
};

module.exports = {
  send,
};
