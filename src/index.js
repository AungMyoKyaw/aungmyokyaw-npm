#!/usr/bin/env node

'use strict';

/**
 * @typedef {Object} NameCardItem
 * @property {string} label - The display label for the link
 * @property {string} url - The URL for the link
 */

/**
 * @typedef {Object} NameCardConfig
 * @property {string} name - The name to display
 * @property {string} about - A short description
 * @property {NameCardItem[]} items - Array of social links
 */

const namecard = require('namecard');

/** @type {NameCardConfig} */
const nameCardConfig = {
  name: 'Aung Myo Kyaw',
  about: 'nothing',
  items: [
    {
      label: 'Github',
      url: 'https://github.com/AungMyoKyaw',
    },
    {
      label: 'Blog',
      url: 'https://blog.aungmyokyaw.com/',
    },
    {
      label: 'Twitter',
      url: 'https://twitter.com/aung_myo_kyaw',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/aungmyokyaw/',
    },
  ],
};

try {
  namecard(nameCardConfig.name, nameCardConfig.about, nameCardConfig.items);
} catch (error) {
  console.error('Failed to display name card:', error.message);
  process.exit(1);
}
