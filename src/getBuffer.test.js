import { getBuffer } from './getBuffer.js';

describe('getBuffer', () => {
  test('should return ArrayBuffer', () => {
    const buffer = getBuffer();
    expect(buffer).toBeInstanceOf(ArrayBuffer);
  });

  test('should return buffer with correct length', () => {
    const buffer = getBuffer();
    const data = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    expect(buffer.byteLength).toBe(data.length * 2);
  });

  test('should contain correct data when converted to string', () => {
    const buffer = getBuffer();
    const bufferView = new Uint16Array(buffer);
    let result = '';
    
    for (let i = 0; i < bufferView.length; i++) {
      result += String.fromCharCode(bufferView[i]);
    }
    
    expect(result).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
  });

  test('should be valid JSON when converted to string', () => {
    const buffer = getBuffer();
    const bufferView = new Uint16Array(buffer);
    let result = '';
    
    for (let i = 0; i < bufferView.length; i++) {
      result += String.fromCharCode(bufferView[i]);
    }
    
    const parsed = JSON.parse(result);
    expect(parsed).toHaveProperty('data');
    expect(parsed.data).toHaveProperty('user');
    expect(parsed.data.user).toHaveProperty('id', 1);
    expect(parsed.data.user).toHaveProperty('name', 'Hitman');
    expect(parsed.data.user).toHaveProperty('level', 10);
  });

  test('should return same buffer on multiple calls', () => {
    const buffer1 = getBuffer();
    const buffer2 = getBuffer();
    
    // They should be different instances but contain same data
    expect(buffer1).not.toBe(buffer2);
    expect(buffer1.byteLength).toBe(buffer2.byteLength);
    
    const view1 = new Uint16Array(buffer1);
    const view2 = new Uint16Array(buffer2);
    
    for (let i = 0; i < view1.length; i++) {
      expect(view1[i]).toBe(view2[i]);
    }
  });
});
