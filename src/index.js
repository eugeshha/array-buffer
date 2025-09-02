import ArrayBufferConverter from './ArrayBufferConverter.js';
import { getBuffer } from './getBuffer.js';

// Демонстрация работы класса ArrayBufferConverter
console.log('ArrayBuffer Converter Demo');

const converter = new ArrayBufferConverter();

// Получаем буфер с помощью функции getBuffer
const buffer = getBuffer();
console.log('Buffer created:', buffer);

// Загружаем буфер в конвертер
converter.load(buffer);
console.log('Buffer loaded into converter');

// Конвертируем в строку
const result = converter.toString();
console.log('Converted to string:', result);

// Парсим JSON
const parsedData = JSON.parse(result);
console.log('Parsed JSON:', parsedData);

// Проверяем структуру данных
console.log('User ID:', parsedData.data.user.id);
console.log('User Name:', parsedData.data.user.name);
console.log('User Level:', parsedData.data.user.level);
