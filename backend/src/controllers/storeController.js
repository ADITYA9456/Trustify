const storeService = require('../services/storeService');

class StoreController {
  async getAllStores(req, res, next) {
    try {
      const {
        page = 1,
        limit = 10,
        search = '',
        sortBy = 'createdAt',
        sortOrder = 'DESC',
      } = req.query;

      const result = await storeService.getAllStores(
        parseInt(page),
        parseInt(limit),
        search,
        sortBy,
        sortOrder.toUpperCase()
      );

      res.status(200).json({
        success: true,
        data: result.stores,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  async getStoreById(req, res, next) {
    try {
      const store = await storeService.getStoreById(req.params.id);

      res.status(200).json({
        success: true,
        data: store,
      });
    } catch (error) {
      if (error.message === 'Store not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  async createStore(req, res, next) {
    try {
      const store = await storeService.createStore(req.body);

      res.status(201).json({
        success: true,
        message: 'Store created successfully',
        data: store,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateStore(req, res, next) {
    try {
      const store = await storeService.updateStore(req.params.id, req.body);

      res.status(200).json({
        success: true,
        message: 'Store updated successfully',
        data: store,
      });
    } catch (error) {
      if (error.message === 'Store not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  async deleteStore(req, res, next) {
    try {
      await storeService.deleteStore(req.params.id);

      res.status(200).json({
        success: true,
        message: 'Store deleted successfully',
      });
    } catch (error) {
      if (error.message === 'Store not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  async getOwnedStores(req, res, next) {
    try {
      const stores = await storeService.getStoresByOwner(req.user.id);

      res.status(200).json({
        success: true,
        data: stores,
      });
    } catch (error) {
      next(error);
    }
  }

  async getStoreRatings(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await storeService.getStoreRatings(
        req.params.id,
        parseInt(page),
        parseInt(limit)
      );

      res.status(200).json({
        success: true,
        data: result.ratings,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAverageRating(req, res, next) {
    try {
      const result = await storeService.getAverageRating(req.params.id);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      if (error.message === 'Store not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }
}

module.exports = new StoreController();
