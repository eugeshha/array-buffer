import ArrayBufferConverter from './ArrayBufferConverter.js';
import { getBuffer } from './getBuffer.js';

describe('ArrayBufferConverter', () => {
  let converter;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
  });

  test('should create converter with null buffer', () => {
    expect(converter.buffer).toBe(null);
  });

  test('should load buffer correctly', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    expect(converter.buffer).toBe(buffer);
  });

  test('should convert buffer to string correctly', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
  });

  test('should throw error when toString called without loaded buffer', () => {
    expect(() => converter.toString()).toThrow('Buffer not loaded');
  });

  test('should handle empty buffer', () => {
    const emptyBuffer = new ArrayBuffer(0);
    converter.load(emptyBuffer);
    const result = converter.toString();
    expect(result).toBe('');
  });

  test('should handle buffer with single character', () => {
    const data = 'A';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    bufferView[0] = data.charCodeAt(0);
    
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe('A');
  });

  test('should handle buffer with multiple characters', () => {
    const data = 'Hello';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe('Hello');
  });

  test('should handle buffer with special characters', () => {
    const data = '{"test":"value"}';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe('{"test":"value"}');
  });

  test('should handle buffer with unicode characters', () => {
    const data = 'Привет';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe('Привет');
  });

  test('should allow loading new buffer after previous one', () => {
    const buffer1 = getBuffer();
    const buffer2 = new ArrayBuffer(4);
    const bufferView2 = new Uint16Array(buffer2);
    bufferView2[0] = 'T'.charCodeAt(0);
    bufferView2[1] = 'e'.charCodeAt(0);
    
    converter.load(buffer1);
    expect(converter.buffer).toBe(buffer1);
    
    converter.load(buffer2);
    expect(converter.buffer).toBe(buffer2);
    
    const result = converter.toString();
    expect(result).toBe('Te');
  });

  test('should work with getBuffer function from task', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    const result = converter.toString();
    
    // Verify it's valid JSON
    const parsed = JSON.parse(result);
    expect(parsed.data.user.id).toBe(1);
    expect(parsed.data.user.name).toBe('Hitman');
    expect(parsed.data.user.level).toBe(10);
  });
});
