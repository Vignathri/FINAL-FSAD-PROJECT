import { describe, it, expect } from 'jest';
import { IndexController } from '../../src/controllers/index';
import { Model } from '../../src/models/index';
import { Service } from '../../src/services/index';

describe('IndexController', () => {
    let controller: IndexController;
    let model: Model;
    let service: Service;

    beforeEach(() => {
        model = new Model();
        service = new Service(model);
        controller = new IndexController(service);
    });

    it('should return the index page', () => {
        const req = {}; // Mock request object
        const res = {
            send: jest.fn(),
        }; // Mock response object

        controller.getIndex(req, res);
        expect(res.send).toHaveBeenCalledWith('Index Page');
    });

    it('should handle postIndex correctly', () => {
        const req = { body: { data: 'test' } }; // Mock request object with body
        const res = {
            send: jest.fn(),
        }; // Mock response object

        controller.postIndex(req, res);
        expect(res.send).toHaveBeenCalledWith('Data received: test');
    });
});