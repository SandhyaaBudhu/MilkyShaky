const SystemConfig = require('../models/SystemConfig');

// GET all configs (supports ?type=Flavour)
exports.getConfig = async (req, res) => {
  try {
    const { type } = req.query;
    const query = type ? { type } : {};
    const configs = await SystemConfig.find(query).lean();
    res.json(configs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET config by key
exports.getConfigByKey = async (req, res) => {
  try {
    const config = await SystemConfig.findOne({ configKey: req.params.key }).lean();
    if (!config) return res.status(404).json({ message: "Config not found" });
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE config
exports.createConfig = async (req, res) => {
  try {
    const { configKey, configValue, type } = req.body;

    if (!configKey || !type || typeof configValue === "undefined") {
      return res.status(400).json({ message: "configKey, configValue and type are required" });
    }

    const exists = await SystemConfig.findOne({ configKey });
    if (exists) return res.status(400).json({ message: "Config key already exists" });

    const newConfig = await SystemConfig.create({
      configKey,
      configValue,
      type,
      lastModifiedBy: req.user?._id,
      lastModifiedDate: new Date()
    });

    res.status(201).json(newConfig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE config
exports.updateConfig = async (req, res) => {
  try {
    const { configValue, type } = req.body;

    const updateObj = {
      lastModifiedDate: new Date(),
      lastModifiedBy: req.user?._id,
    };

    if (typeof configValue !== "undefined") updateObj.configValue = configValue;
    if (typeof type !== "undefined") updateObj.type = type;

    const updatedConfig = await SystemConfig.findOneAndUpdate(
      { configKey: req.params.key },
      updateObj,
      { new: true }
    );

    if (!updatedConfig) return res.status(404).json({ message: "Config not found" });

    res.json(updatedConfig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE config
exports.deleteConfig = async (req, res) => {
  try {
    const deleted = await SystemConfig.findOneAndDelete({ configKey: req.params.key });
    if (!deleted) return res.status(404).json({ message: "Config not found" });
    res.json({ message: "Config deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
