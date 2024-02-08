'use client';
export const getTimestamp = () => new Date().toLocaleString('sv', { timeZone: 'UTC' }) + 'Z';
