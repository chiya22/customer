const { Resend } = require("resend");

const log4js = require("log4js");
const logger = log4js.configure("./config/log4js-config.json").getLogger();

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
