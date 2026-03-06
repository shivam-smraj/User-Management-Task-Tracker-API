const { generateToken, verifyToken } = require('../../src/utils/jwt');

describe('JWT Utilities', () => {
    const userId = 'user-123';
    const role = 'ADMIN';

    it('should generate a valid JWT token', () => {
        const token = generateToken(userId, role);
        expect(token).toBeDefined();
        expect(typeof token).toBe('string');
    });

    it('should verify a valid token and return decoded payload', () => {
        const token = generateToken(userId, role);
        const decoded = verifyToken(token);

        expect(decoded.id).toBe(userId);
        expect(decoded.role).toBe(role);
        expect(decoded.iat).toBeDefined();
        expect(decoded.exp).toBeDefined();
    });

    it('should throw an error for an invalid token', () => {
        expect(() => verifyToken('invalid.token.string')).toThrow();
    });
});
