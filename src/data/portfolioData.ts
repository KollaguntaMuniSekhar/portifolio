import { Project, Certification, EducationItem, SkillCategory, CodeSnippet } from '../types';

export const PERSONAL_INFO = {
  name: 'KOLLAGUNTA MUNI SEKHAR',
  firstName: 'Muni Sekhar',
  title: 'Full Stack Java Developer',
  headline: 'Computer Science Graduate specializing in Java, Object-Oriented Design, and Data Structures',
  location: 'Bengaluru, Karnataka, India',
  phone: '9392797641',
  email: 'munisekhark11@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/kollagunta-muni-sekhar/',
  gitHub: 'https://github.com/KollaguntaMuniSekhar',
  youtube: 'https://www.youtube.com/@ChaloMuni',
  instagram: 'https://www.instagram.com/muni_sekhar_k',
  snapchat: 'https://www.snapchat.com/add/muni11234',
  x: 'https://x.com/MuniRoy847805',
  socialHandles: {
    youtube: 'ChaloMuni',
    instagram: 'muni_sekhar_k',
    snapchat: 'muni11234',
    linkedin: 'kollagunta-muni-sekhar',
    github: 'KollaguntaMuniSekhar',
    x: 'MuniRoy847805',
  },
  cgpa: '7.48',
  batch: 'Nov 2022 - May 2026',
  college: 'Siddharth Institute of Engineering and Technology, Puttur, Tirupati Dist.',
  degree: 'Bachelor of Technology, Computer Science and Engineering',
  summary: `Enthusiastic Computer Science graduate with strong skills in Java programming, object-oriented design, and data structures. Experienced in building small-scale applications and solving algorithmic problems using Java. Eager to contribute to software development teams by writing clean, efficient code and continuously learning new technologies.`,
  languagesSpoken: ['Telugu', 'Hindi', 'English'],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconName: 'Code2',
    description: 'Core object-oriented and web scripting languages',
    skills: [
      { name: 'Java', level: 90, highlight: true, tags: ['OOP', 'Core Java', 'Collections', 'Data Structures'] },
      { name: 'JavaScript', level: 85, highlight: true, tags: ['ES6+', 'DOM Scripting', 'Async JS'] },
      { name: 'HTML & CSS', level: 88, highlight: true, tags: ['Responsive Web UI', 'Flexbox', 'Modern Layouts'] },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    iconName: 'Layers',
    description: 'Modern web & enterprise framework stack',
    skills: [
      { name: 'React', level: 85, highlight: true, tags: ['Frontend', 'Hooks', 'Components'] },
      { name: 'Spring Boot', level: 88, highlight: true, tags: ['REST APIs', 'Backend Services'] },
      { name: 'Hibernate', level: 82, highlight: true, tags: ['ORM', 'JPA Persistence', 'Data Mapping'] },
    ],
  },
  {
    title: 'Databases',
    iconName: 'Database',
    description: 'Relational & Document Database Management Systems',
    skills: [
      { name: 'MySQL', level: 88, highlight: true, tags: ['Relational Schema', 'Queries', 'Indexing'] },
      { name: 'MongoDB', level: 80, highlight: true, tags: ['NoSQL', 'Document Store', 'CRUD'] },
    ],
  },
  {
    title: 'Tools & Platforms',
    iconName: 'Wrench',
    description: 'Developer environments and version control',
    skills: [
      { name: 'Git', level: 88, highlight: true, tags: ['Version Control', 'CLI'] },
      { name: 'GitHub', level: 90, highlight: true, tags: ['Repositories', 'Collaboration'] },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'food-delivery-app',
    title: 'Food Delivery Application',
    period: 'Nov 2022 - May 2026',
    subtitle: 'Java Full Stack Developer',
    description: 'Designed and developed a full-stack food delivery platform enabling users to browse restaurants, place orders, and track deliveries in real-time.',
    longDescription: 'Designed and developed a full-stack food delivery platform enabling users to browse restaurants, place orders, and track deliveries in real-time. Built responsive frontend using HTML, CSS and JavaScript for seamless user experience across devices. Integrated MySQL database for storing user profiles, restaurant menus, and order history with optimized queries for performance.',
    architecture: [
      'Frontend: Responsive HTML, CSS, JavaScript interface',
      'Backend & Persistence: JDBC, JEE, JSP servlet framework',
      'Database: MySQL database for storing user profiles, menus, and order history',
    ],
    techStack: ['HTML', 'CSS', 'JDBC', 'JEE', 'JSP', 'MySQL', 'Java'],
    keyFeatures: [
      'Designed and developed full-stack food delivery platform with live order tracking',
      'Built responsive frontend using HTML, CSS and JavaScript for seamless UX',
      'Integrated MySQL database for storing profiles, restaurant menus, and order history',
      'Enhanced user experience with features like live order tracking, search filters, and personalized recommendations',
    ],
    highlights: [
      'Designed and developed a full-stack food delivery platform enabling users to browse restaurants, place orders, and track deliveries in real-time.',
      'Built responsive frontend using HTML, CSS and JavaScript for seamless user experience across devices.',
      'Integrated MySQL database for storing user profiles, restaurant menus, and order history with optimized queries for performance.',
      'Enhanced user experience with features like live order tracking, search filters, and personalized recommendations.',
    ],
    demoType: 'interactive_api',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: 'Managing Happiness',
    issuer: 'Harvard University via edX',
    platform: 'edX',
    date: 'Apr 2024',
    verificationId: '94e48867540c47f3ade827f3b6da95c4',
    verifyUrl: 'https://courses.edx.org/certificates/94e48867540c47f3ade827f3b6da95c4',
    skillsLearned: ['Emotional Intelligence', 'Leadership', 'Workplace Harmony', 'Mindfulness', 'Stress Resilience'],
    description: 'Explores science-backed principles of positive psychology, human management, self-awareness, and building productive collaborative work environments.',
    badgeColor: 'from-amber-500 to-orange-600',
  },
  {
    id: 'cert-2',
    title: 'WebML102: Google AI for JavaScript Developers with TensorFlow.js',
    issuer: 'Google via edX',
    platform: 'edX',
    date: 'Apr 2024',
    verificationId: 'c6c42b46a8604cca9c59a811dceb77fb',
    verifyUrl: 'https://courses.edx.org/certificates/c6c42b46a8604cca9c59a811dceb77fb',
    skillsLearned: ['TensorFlow.js', 'Machine Learning in Browser', 'Computer Vision', 'Pretrained AI Models', 'JS AI Pipelines'],
    description: 'Comprehensive certification by Google engineering team on implementing machine learning models client-side using JavaScript and TensorFlow.js.',
    badgeColor: 'from-blue-600 to-cyan-500',
  },
  {
    id: 'cert-3',
    title: 'CAD101EN: Introduction to Web Development with HTML5, CSS3, and JavaScript',
    issuer: 'IBM via edX',
    platform: 'edX',
    date: 'Dec 2024',
    verificationId: 'b3b1366bfff74bd9b81e9a84626c6c01',
    verifyUrl: 'https://courses.edx.org/certificates/b3b1366bfff74bd9b81e9a84626c6c01',
    skillsLearned: ['Responsive Web Design', 'HTML5 Architecture', 'CSS3 Flexbox/Grid', 'DOM Scripting', 'Developer Tools'],
    description: 'Practical IBM program covering standard frontend engineering, semantic web layout design, browser performance, and interactive client scripting.',
    badgeColor: 'from-emerald-500 to-teal-700',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Siddharth Institute of Engineering and Technology',
    location: 'Puttur, Tirupati Dist.',
    degree: 'Bachelor of Technology',
    major: 'Computer Science and Engineering',
    period: 'Nov 2022 - May 2026',
    cgpa: '7.48',
    highlights: [
      'Strong academic foundation in Java programming, Object-Oriented Design, and Data Structures & Algorithms',
      'Database Management Systems (MySQL, Relational Schema & Query Optimization)',
      'Web Development & Software Engineering Principles',
    ],
  },
  {
    institution: 'Sri Shirdi Sai Junior College',
    location: 'Rly Kodur, Tirupati Dist.',
    degree: 'Intermediate (MPC / Class XII)',
    major: 'Mathematics, Physics & Chemistry',
    period: '2020 - 2022',
    cgpa: '62.4%',
    highlights: [
      'Completed Board of Intermediate Education in Mathematics, Physics, and Chemistry (MPC)',
      'Developed strong mathematical problem solving, physics, and chemistry concepts',
    ],
  },
  {
    institution: 'Victory High School',
    location: 'Rly Kodur, Tirupati Dist.',
    degree: 'Secondary School Certificate (SSC / Class X)',
    major: 'General Academics & Sciences',
    period: '2019 - 2020',
    cgpa: '89.3%',
    highlights: [
      'Graduated Class 10 (SSC) with distinguished academic score of 89.3%',
      'Consistently performed amongst top academic students in mathematics & sciences',
    ],
  },
];

export const JAVA_CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'snippet-lru-cache',
    title: 'Core Java Data Structure - Custom LRU Cache Implementation',
    language: 'java',
    filename: 'LRUCache.java',
    description: 'O(1) time complexity cache data structure using HashMap and Doubly LinkedList in Java.',
    code: `package com.munisekhar.dsa;

import java.util.HashMap;
import java.util.Map;

public class LRUCache<K, V> {

    private class Node {
        K key;
        V value;
        Node prev, next;
        Node(K key, V value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int capacity;
    private final Map<K, Node> map;
    private final Node head, tail;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.map = new HashMap<>();
        this.head = new Node(null, null);
        this.tail = new Node(null, null);
        head.next = tail;
        tail.prev = head;
    }

    public synchronized V get(K key) {
        if (!map.containsKey(key)) return null;
        Node node = map.get(key);
        removeNode(node);
        addFirst(node);
        return node.value;
    }

    public synchronized void put(K key, V value) {
        if (map.containsKey(key)) {
            Node node = map.get(key);
            node.value = value;
            removeNode(node);
            addFirst(node);
        } else {
            if (map.size() >= capacity) {
                map.remove(tail.prev.key);
                removeNode(tail.prev);
            }
            Node newNode = new Node(key, value);
            map.put(key, newNode);
            addFirst(newNode);
        }
    }

    private void addFirst(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    private void removeNode(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
}`,
  },
  {
    id: 'snippet-hibernate-util',
    title: 'Hibernate ORM SessionFactory & Configuration Utility',
    language: 'java',
    filename: 'HibernateUtil.java',
    description: 'Singleton Hibernate SessionFactory manager utilizing StandardServiceRegistry and metadata mapping.',
    code: `package com.munisekhar.util;

import org.hibernate.SessionFactory;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;

public class HibernateUtil {

    private static SessionFactory sessionFactory;

    static {
        final StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure() // loads hibernate.cfg.xml
                .build();
        try {
            sessionFactory = new MetadataSources(registry)
                    .buildMetadata()
                    .buildSessionFactory();
        } catch (Exception e) {
            StandardServiceRegistryBuilder.destroy(registry);
            e.printStackTrace();
        }
    }

    public static SessionFactory getSessionFactory() {
        return sessionFactory;
    }

    public static void shutdown() {
        if (sessionFactory != null) {
            sessionFactory.close();
        }
    }
}`,
  },
];
