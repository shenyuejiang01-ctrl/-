/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: '校内作品' | '实习作品' | '海外项目';
  description: string;
  tags: string[];
  imageUrl: string;
  link?: string;
  stats?: { label: string; value: string }[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  details: string[];
}
