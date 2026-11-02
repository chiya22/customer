var express = require("express");
var router = express.Router();

const log4js = require("log4js");
const logger = log4js.configure("./config/log4js-config.json").getLogger();

const security = require("../../util/security");
const tool = require("../../util/tool");
const cron = require("../../util/cron");

const m_perinfo = require("../../model/perinfo");

/**
 * 会議室稼働率画面へ
 */
 router.get("/", security.authorize(), (req, res, next) => {
  (async () => {
    const retObjPer = await m_perinfo.selectAll();
    res.render("admin/top", {
      results: retObjPer,
    });
  })();
});

//会議室情報のリカバリ
router.post("/recovery", security.authorize(), (req, res, next) => {

  (async () => {
    try {
      const yyyymm_recovery = req.body.yyyymm_target;
      const yyyymm_current = tool.getYYYYMMDD(new Date());
      const num = tool.diffMonths(yyyymm_recovery, yyyymm_current);

      logger.info(`会議室稼働率リカバリ開始：${yyyymm_recovery}（相対月：${num}）`);

      await cron.dlinfo(num);

      await cron.clearYoyakuInfo(num);

      await cron.setYoyakuInfo(num);

      await tool.sleep(10000);

      await cron.setPerInfo(num);

      logger.info(`会議室稼働率リカバリ終了：${yyyymm_recovery}`);
      res.redirect(req.baseUrl);
    } catch (err) {
      logger.error(`会議室稼働率リカバリエラー：${req.body.yyyymm_target}：${err.message}`);
      logger.error(err.stack);
      next(err);
    }
  })();

});

module.exports = router;
