'use strict';
document.addEventListener('DOMContentLoaded', ()=>{
    const translations = {
        en: {
            specs: 'SPECS',
            specs1: 'SPECS',
            buy: 'BUY',
            buy1: 'BUY',
            headerTitle: 'FUTURISTIC<br>WIRELESS<br>SPEAKER',
            headerSubtitle: "Luna\u2019s performance is balanced and smooth in allfrequency ranges which makes the music both naturallypleasant and distinctly more layered.",
            ourStory: 'OUR STORY',
            aboutUs: 'ABOUT US',
            features: 'FEATURES',
            getInTouch: 'GET IN TOUCH',
            designTitle: 'Futuristic Design',
            designText: "To give Luna a truly flawless look,we specifically picked aircraft grade aluminum as its materialand adopted both  three-dimensional stretch-bending technologyand a high precision cold forging technique.",
            tweeterTitle: 'Tweeter Speaker System',
            tweeterText: "To deliver a more layered sound performance better than a solefull-range speaker, our team equipped Luna with one more tweeterspeaker responsible for high-frequency sound independently.",
            multiroomTitle: 'Multiroom System',
            multiroomText: "Luna is natively compatible with your home Wi-Fi.Set up multiple speakers in differentrooms to expand your music experience into the entire house.",
            intuitiveTitle: 'Intuitive Lighting System',
            intuitiveText: "An intuitive user interface allows you to adjust the hueand saturation of color for lightingthat fits any mood and situation.",
            designedTitle: 'DESIGNED FOR THE FUTURE',
            designedText: "In 2014, a group of geeky industrial designers, engineering veterans and acoustic experts formed crazybaby. This is a bunch ofpassionate people who are crazy enough to think they can challengethe industry with disruptive audio products.",
            designedLink: 'SEE MORE ABOUT US',
            lunaTitle: 'LUNA EYE',
            lunaText: "Luna Eye is to the essence of this innovative light and audio system. It comprises an independent tweeter speaker, a light guiding component, a dome and a ring ornament.",
            lunaLink: 'SEE MORE ABOUT US',
            testimonialText: "It really took me by surprise honestly to have such full beautiful sound that coming out of this small compact device. And with  the brush aluminum surface, it feels so familiar. Like my iPhone.",
            name: 'Garrett Martin',
            director: 'Creative Director',
            connectivity: 'CONNECTIVITY',
            wireless: 'Hands Free Wireless Audio',
            multiroomSystem: 'Smart Multiroom System Set UpE',
            partyMode: 'Party Mode with 6.0 Units and above',
            meshnet: 'MESHNET Multi Speaker Network',
            appFeatures: 'App Features',
            musicSchedule: 'Customize Music Schedule',
            wakeUp: 'Wake Up with Favorite Songs',
            detectionAuto: 'Home Detection Auto Wake Up',
            colorWheel: 'Color Wheel',
            soundMusic: 'Sound & Music',
            basePower: 'Feel-in-chest Base Power',
            digitalAudio: 'Lossless Digital Audio Transmission',
            stereoPairing: 'Easy & Stable Stereo Pairing',
            frequencySound: 'Crisp and Clear High Frequency Sound',
            streams: 'Streams from Cloud Music and Local Library',
            autoMusic: 'Auto Music from Last Song Stopped',
            questions: 'DO YOU HAVE ANY QUESTIONS?',
            send: 'Send',
            allRights: "\xa9 2019 All rights reserved. Terms of Use & Privacy Policy",
            emailPlaceholder: 'Your email...',
            messagePlaceholder: 'Your message...'
        },
        ua: {
            specs: "\u0425\u0410\u0420\u0410\u041A\u0422\u0415\u0420\u0418\u0421\u0422\u0418\u041A\u0418",
            specs1: "\u0425\u0410\u0420\u0410\u041A\u0422\u0415\u0420\u0418\u0421\u0422\u0418\u041A\u0418",
            buy: "\u041A\u0423\u041F\u0418\u0422\u0418",
            buy1: "\u041A\u0423\u041F\u0418\u0422\u0418",
            headerTitle: "\u041F\u0420\u041E\u0413\u0420\u0415\u0421\u0418\u0412\u041D\u0410<br>\u0421\u041C\u0410\u0420\u0422<br>\u041A\u041E\u041B\u041E\u041D\u041A\u0410",
            headerSubtitle: "\u0417\u0432\u0443\u0447\u0430\u043D\u043D\u044F Luna \u0437\u0431\u0430\u043B\u0430\u043D\u0441\u043E\u0432\u0430\u043D\u0435 \u0456 \u043F\u043B\u0430\u0432\u043D\u0435 \u0443 \u0432\u0441\u0456\u0445 \u0447\u0430\u0441\u0442\u043E\u0442\u043D\u0438\u0445 \u0434\u0456\u0430\u043F\u0430\u0437\u043D\u0430\u0445, \u0449\u043E \u0440\u043E\u0431\u0438\u0442\u044C \u043C\u0443\u0437\u0438\u043A\u0443 \u043F\u0440\u0438\u0440\u043E\u0434\u043D\u043E \u043F\u0440\u0438\u0454\u043C\u043D\u043E\u044E \u0456 \u0432\u043E\u0434\u043D\u043E\u0447\u0430\u0441 \u0431\u0456\u043B\u044C\u0448 \u0431\u0430\u0433\u0430\u0442\u043E\u0448\u0430\u0440\u043E\u0432\u043E\u044E.",
            ourStory: "\u041D\u0410\u0428\u0410 \u0406\u0421\u0422\u041E\u0420\u0406\u042F",
            aboutUs: "\u041F\u0420\u041E \u041D\u0410\u0421",
            features: "\u041C\u041E\u0416\u041B\u0418\u0412\u041E\u0421\u0422\u0406",
            getInTouch: "\u0417\u0412\u2019\u042F\u0417\u0410\u0422\u0418\u0421\u042F",
            designTitle: "\u0424\u0443\u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u043D\u0438\u0439 \u0434\u0438\u0437\u0430\u0439\u043D",
            designText: "\u0429\u043E\u0431 \u043D\u0430\u0434\u0430\u0442\u0438 Luna \u0431\u0435\u0437\u0434\u043E\u0433\u0430\u043D\u043D\u0438\u0439 \u0432\u0438\u0433\u043B\u044F\u0434, \u043C\u0438 \u043E\u0431\u0440\u0430\u043B\u0438 \u0430\u0432\u0456\u0430\u0446\u0456\u0439\u043D\u0438\u0439 \u0430\u043B\u044E\u043C\u0456\u043D\u0456\u0439 \u044F\u043A \u043C\u0430\u0442\u0435\u0440\u0456\u0430\u043B \u0456 \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u0432\u0430\u043B\u0438 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0456\u044E \u0442\u0440\u0438\u0432\u0438\u043C\u0456\u0440\u043D\u043E\u0433\u043E \u0433\u043D\u0443\u0442\u0442\u044F \u0442\u0430 \u0432\u0438\u0441\u043E\u043A\u043E\u0442\u043E\u0447\u043D\u0435 \u0445\u043E\u043B\u043E\u0434\u043D\u0435 \u043A\u0443\u0432\u0430\u043D\u043D\u044F.",
            tweeterTitle: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u043D\u0430 \u0412\u0427-\u0441\u0438\u0441\u0442\u0435\u043C\u0430",
            tweeterText: "\u0429\u043E\u0431 \u0437\u0430\u0431\u0435\u0437\u043F\u0435\u0447\u0438\u0442\u0438 \u0431\u0456\u043B\u044C\u0448 \u0431\u0430\u0433\u0430\u0442\u043E\u0440\u0456\u0432\u043D\u0435\u0432\u0435 \u0437\u0432\u0443\u0447\u0430\u043D\u043D\u044F, \u043D\u0456\u0436 \u0443 \u0454\u0434\u0438\u043D\u043E\u0433\u043E \u043F\u043E\u0432\u043D\u043E\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D\u043D\u043E\u0433\u043E \u0434\u0438\u043D\u0430\u043C\u0456\u043A\u0430, \u043D\u0430\u0448\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043E\u0441\u043D\u0430\u0441\u0442\u0438\u043B\u0430 Luna \u0449\u0435 \u043E\u0434\u043D\u0438\u043C \u0432\u0438\u0441\u043E\u043A\u043E\u0447\u0430\u0441\u0442\u043E\u0442\u043D\u0438\u043C \u0434\u0438\u043D\u0430\u043C\u0456\u043A\u043E\u043C, \u044F\u043A\u0438\u0439 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0430\u0454 \u0437\u0430 \u0432\u0438\u0441\u043E\u043A\u043E\u0447\u0430\u0441\u0442\u043E\u0442\u043D\u0435 \u0437\u0432\u0443\u0447\u0430\u043D\u043D\u044F \u043D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u043E \u0432\u0456\u0434 \u043D\u044C\u043E\u0433\u043E.",
            multiroomTitle: "\u041C\u0443\u043B\u044C\u0442\u0438\u0440\u0443\u043C \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
            multiroomText: "Luna \u0441\u0443\u043C\u0456\u0441\u043D\u0430 \u0437 \u0432\u0430\u0448\u0438\u043C \u0434\u043E\u043C\u0430\u0448\u043D\u0456\u043C Wi-Fi. \u0412\u0441\u0442\u0430\u043D\u043E\u0432\u0456\u0442\u044C \u043A\u0456\u043B\u044C\u043A\u0430 \u043A\u043E\u043B\u043E\u043D\u043E\u043A \u0443 \u0440\u0456\u0437\u043D\u0438\u0445 \u043A\u0456\u043C\u043D\u0430\u0442\u0430\u0445, \u0449\u043E\u0431 \u0440\u043E\u0437\u0448\u0438\u0440\u0438\u0442\u0438 \u043C\u043E\u0436\u043B\u0438\u0432\u043E\u0441\u0442\u0456 \u043F\u0440\u043E\u0441\u043B\u0443\u0445\u043E\u0432\u0443\u0432\u0430\u043D\u043D\u044F \u043C\u0443\u0437\u0438\u043A\u0438 \u0432 \u0443\u0441\u044C\u043E\u043C\u0443 \u0431\u0443\u0434\u0438\u043D\u043A\u0443.",
            intuitiveTitle: "\u0406\u043D\u0442\u0443\u0457\u0442\u0438\u0432\u043D\u0435 \u043E\u0441\u0432\u0456\u0442\u043B\u0435\u043D\u043D\u044F",
            intuitiveText: "\u0406\u043D\u0442\u0443\u0457\u0442\u0438\u0432\u043D\u043E \u0437\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u0438\u0439 \u043A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0446\u044C\u043A\u0438\u0439 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0434\u043E\u0437\u0432\u043E\u043B\u044F\u0454 \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u0442\u0438 \u0432\u0456\u0434\u0442\u0456\u043D\u043E\u043A \u0456 \u043D\u0430\u0441\u0438\u0447\u0435\u043D\u0456\u0441\u0442\u044C \u043A\u043E\u043B\u044C\u043E\u0440\u0443 \u0434\u043B\u044F \u043E\u0441\u0432\u0456\u0442\u043B\u0435\u043D\u043D\u044F, \u0449\u043E \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0430\u0454 \u0431\u0443\u0434\u044C-\u044F\u043A\u043E\u043C\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u044E \u0456 \u0441\u0438\u0442\u0443\u0430\u0446\u0456\u0457.",
            designedTitle: "\u0421\u0422\u0412\u041E\u0420\u0415\u041D\u0406 \u0414\u041B\u042F \u041C\u0410\u0419\u0411\u0423\u0422\u041D\u042C\u041E\u0413\u041E",
            designedText: "\u0423 2014 \u0440\u043E\u0446\u0456 \u0433\u0440\u0443\u043F\u0430 \u0434\u0438\u0432\u0430\u043A\u0443\u0432\u0430\u0442\u0438\u0445 \u043F\u0440\u043E\u043C\u0438\u0441\u043B\u043E\u0432\u0438\u0445 \u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440\u0456\u0432, \u0432\u0435\u0442\u0435\u0440\u0430\u043D\u0456\u0432 \u0456\u043D\u0436\u0435\u043D\u0435\u0440\u0456\u0457 \u0442\u0430 \u0435\u043A\u0441\u043F\u0435\u0440\u0442\u0456\u0432 \u0437 \u0430\u043A\u0443\u0441\u0442\u0438\u043A\u0438 \u0437\u0430\u0441\u043D\u0443\u0432\u0430\u043B\u0438 crazybaby. \u0426\u0435 \u0433\u0440\u0443\u043F\u0430 \u043F\u0440\u0438\u0441\u0442\u0440\u0430\u0441\u043D\u0438\u0445 \u043B\u044E\u0434\u0435\u0439, \u044F\u043A\u0456 \u043D\u0430\u0441\u0442\u0456\u043B\u044C\u043A\u0438 \u0431\u043E\u0436\u0435\u0432\u0456\u043B\u044C\u043D\u0456, \u0449\u043E \u0432\u0432\u0430\u0436\u0430\u044E\u0442\u044C, \u0449\u043E \u043C\u043E\u0436\u0443\u0442\u044C \u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0438\u043A\u043B\u0438\u043A \u0456\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0457, \u0441\u0442\u0432\u043E\u0440\u0438\u0432\u0448\u0438 \u0440\u0435\u0432\u043E\u043B\u044E\u0446\u0456\u0439\u043D\u0456 \u0430\u0443\u0434\u0456\u043E\u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0438. ",
            designedLink: "\u0414\u0406\u0417\u041D\u0410\u0419\u0422\u0415\u0421\u042F \u0411\u0406\u041B\u042C\u0428\u0415 \u041F\u0420\u041E \u041D\u0410\u0421",
            lunaTitle: "\u041C\u0406\u0421\u042F\u0427\u041D\u0415 \u041E\u041A\u041E",
            lunaText: "\u041C\u0456\u0441\u044F\u0447\u043D\u0435 \u041E\u043A\u043E - \u0446\u0435 \u0441\u0443\u0442\u044C \u0446\u0456\u0454\u0457 \u0456\u043D\u043D\u043E\u0432\u0430\u0446\u0456\u0439\u043D\u043E\u0457 \u0441\u0432\u0456\u0442\u043B\u043E-\u0430\u0443\u0434\u0456\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0438. \u0412\u043E\u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437 \u043D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u043E\u0433\u043E \u0432\u0438\u0441\u043E\u043A\u043E\u0447\u0430\u0441\u0442\u043E\u0442\u043D\u043E\u0433\u043E \u0434\u0438\u043D\u0430\u043C\u0456\u043A\u0430, \u0441\u0432\u0456\u0442\u043B\u043E\u0432\u043E\u0434\u043D\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430, \u043A\u0443\u043F\u043E\u043B\u0430 \u0442\u0430 \u043A\u0456\u043B\u044C\u0446\u0435\u0432\u043E\u0457 \u043F\u0440\u0438\u043A\u0440\u0430\u0441\u0438.",
            lunaLink: "\u0414\u0406\u0417\u041D\u0410\u0419\u0422\u0415\u0421\u042F \u0411\u0406\u041B\u042C\u0428\u0415 \u041F\u0420\u041E \u041D\u0410\u0421",
            testimonialText: '"\u0427\u0435\u0441\u043D\u043E \u043A\u0430\u0436\u0443\u0447\u0438, \u044F \u0431\u0443\u0432 \u0437\u0434\u0438\u0432\u043E\u0432\u0430\u043D\u0438\u0439 \u0442\u0430\u043A\u0438\u043C \u043F\u043E\u0432\u043D\u0438\u043C \u0456 \u043A\u0440\u0430\u0441\u0438\u0432\u0438\u043C \u0437\u0432\u0443\u0447\u0430\u043D\u043D\u044F\u043C, \u044F\u043A\u0435 \u0432\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u0437 \u0446\u044C\u043E\u0433\u043E \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u044E. \u0410 \u0437\u0430\u0432\u0434\u044F\u043A\u0438  \u043C\u0430\u0442\u043E\u0432\u0456\u0439 \u0430\u043B\u044E\u043C\u0456\u043D\u0456\u0454\u0432\u0456\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u0456 \u0432\u0456\u043D \u0432\u0456\u0434\u0447\u0443\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0430\u043A\u0438\u043C \u0437\u043D\u0430\u0439\u043E\u043C\u0438\u043C. \u042F\u043A \u043C\u0456\u0439 iPhone\u201D',
            name: "\u0413\u0430\u0440\u0440\u0435\u0442\u0442 \u041C\u0430\u0440\u0442\u0456\u043D",
            director: "\u041A\u0440\u0435\u0430\u0442\u0438\u0432\u043D\u0438\u0439 \u0414\u0438\u0440\u0435\u043A\u0442\u043E\u0440",
            connectivity: "\u0417\u0412'\u042F\u0417\u041E\u041A",
            wireless: '\u0411\u0435\u0437\u0434\u0440\u043E\u0442\u043E\u0432\u0438\u0439 \u0430\u0443\u0434\u0456\u043E \u0437\u0432\'\u044F\u0437\u043E\u043A "\u0412\u0456\u043B\u044C\u043D\u0456 \u0440\u0443\u043A\u0438"',
            multiroomSystem: "\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u043C\u0443\u043B\u044C\u0442\u0438\u0440\u0443\u043C-\u0441\u0438\u0441\u0442\u0435\u043C\u0438",
            partyMode: "\u0420\u0435\u0436\u0438\u043C \u0432\u0435\u0447\u0456\u0440\u043A\u0438 \u0437 6.0 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u044F\u043C\u0438 \u0456 \u0432\u0438\u0449\u0435",
            meshnet: "MESHNET \u041C\u0435\u0440\u0435\u0436\u0430 \u0437 \u0434\u0435\u043A\u0456\u043B\u044C\u043A\u043E\u043C\u0430 \u0434\u0438\u043D\u0430\u043C\u0456\u043A\u0430\u043C\u0438",
            appFeatures: "\u0424\u0423\u041D\u041A\u0426\u0406\u0407 \u041F\u0420\u041E\u0413\u0420\u0410\u041C\u0418",
            musicSchedule: "\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0439\u0442\u0435 \u043C\u0443\u0437\u0438\u0447\u043D\u0438\u0439 \u0440\u043E\u0437\u043A\u043B\u0430\u0434",
            wakeUp: "\u041F\u0440\u043E\u043A\u0438\u0434\u0430\u0439\u0442\u0435\u0441\u044F \u0437 \u0443\u043B\u044E\u0431\u043B\u0435\u043D\u0438\u043C\u0438 \u043F\u0456\u0441\u043D\u044F\u043C\u0438",
            detectionAuto: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0435 \u043F\u0440\u043E\u0431\u0443\u0434\u0436\u0435\u043D\u043D\u044F \u043F\u0440\u0438 \u0432\u0438\u044F\u0432\u043B\u0435\u043D\u043D\u0456 \u0431\u0443\u0434\u0438\u043D\u043A\u0443",
            colorWheel: "\u041A\u043E\u043B\u044C\u043E\u0440\u043E\u0432\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",
            soundMusic: "\u0417\u0412\u0423\u041A \u0406 \u041C\u0423\u0417\u0418\u041A\u0410",
            basePower: "\u0411\u0430\u0437\u043E\u0432\u0430 \u043F\u043E\u0442\u0443\u0436\u043D\u0456\u0441\u0442\u044C, \u0449\u043E \u0432\u0456\u0434\u0447\u0443\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u0433\u0440\u0443\u0434\u044F\u0445",
            digitalAudio: "\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0433\u043E \u0430\u0443\u0434\u0456\u043E \u0431\u0435\u0437 \u0432\u0442\u0440\u0430\u0442",
            stereoPairing: "\u041F\u0440\u043E\u0441\u0442\u0435 \u0442\u0430 \u0441\u0442\u0430\u0431\u0456\u043B\u044C\u043D\u0435 \u0441\u0442\u0435\u0440\u0435\u043E\u0441\u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043D\u044F",
            frequencySound: "\u0427\u0456\u0442\u043A\u0438\u0439 \u0456 \u0447\u0438\u0441\u0442\u0438\u0439 \u0432\u0438\u0441\u043E\u043A\u043E\u0447\u0430\u0441\u0442\u043E\u0442\u043D\u0438\u0439 \u0437\u0432\u0443\u043A",
            streams: "\u0421\u0442\u0440\u0438\u043C\u0456\u043D\u0433 \u0437 \u0445\u043C\u0430\u0440\u0438 \u0442\u0430 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0457 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438",
            autoMusic: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0435 \u0432\u0456\u0434\u0442\u0432\u043E\u0440\u0435\u043D\u043D\u044F \u043C\u0443\u0437\u0438\u043A\u0438 \u0437 \u043E\u0441\u0442\u0430\u043D\u043D\u044C\u043E\u0457 \u0437\u0443\u043F\u0438\u043D\u0435\u043D\u043E\u0457 \u043F\u0456\u0441\u043D\u0456",
            questions: "\u0423 \u0412\u0410\u0421 \u0404 \u0417\u0410\u041F\u0418\u0422\u0410\u041D\u041D\u042F?",
            send: "\u041D\u0410\u0414\u0406\u0421\u041B\u0410\u0422\u0418",
            allRights: "\xa9 2019 \u0412\u0441\u0456 \u043F\u0440\u0430\u0432\u0430 \u0437\u0430\u0445\u0438\u0449\u0435\u043D\u0456. \u0423\u043C\u043E\u0432\u0438 \u0432\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u043D\u043D\u044F \u0442\u0430 \u043F\u043E\u043B\u0456\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0456\u0434\u0435\u043D\u0446\u0456\u0439\u043D\u043E\u0441\u0442\u0456",
            emailPlaceholder: "\u0412\u0430\u0448 email...",
            messagePlaceholder: "\u0412\u0430\u0448\u0435 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F..."
        }
    };
    function setLanguage(lang) {
        const t = translations[lang];
        document.querySelector('.top-bar__icons > div').textContent = t.specs;
        document.querySelector('.nav__icons > div').textContent = t.specs;
        document.querySelector('.icon--buy').textContent = t.buy;
        document.querySelector('.nav__icon--buy').textContent = t.buy1;
        document.querySelector('.header__title').innerHTML = t.headerTitle;
        document.querySelector('.header__title--low').textContent = t.headerSubtitle;
        document.querySelector('a[href="#our story"]').textContent = t.ourStory;
        document.querySelector('a[href="#about us"]').textContent = t.aboutUs;
        document.querySelector('a[href="#features"]').textContent = t.features;
        document.querySelector('a[href="#touch"').textContent = t.getInTouch;
        document.querySelector('.testimonial__text').textContent = t.testimonialText;
        document.querySelector('.testimonial__name').textContent = t.name;
        document.querySelector('.testimonial__position').textContent = t.director;
        document.querySelector('.characteristics__title').textContent = t.connectivity;
        document.querySelector('.connection__title').textContent = t.questions;
        document.querySelectorAll('.product__title')[0].textContent = t.designTitle;
        document.querySelectorAll('.product__description')[0].textContent = t.designText;
        document.querySelectorAll('.product__title')[1].textContent = t.tweeterTitle;
        document.querySelectorAll('.product__description')[1].textContent = t.tweeterText;
        document.querySelectorAll('.product__title')[2].textContent = t.multiroomTitle;
        document.querySelectorAll('.product__description')[2].textContent = t.multiroomText;
        document.querySelectorAll('.product__title')[3].textContent = t.intuitiveTitle;
        document.querySelectorAll('.product__description')[3].textContent = t.intuitiveText;
        document.querySelectorAll('.facts__title')[0].textContent = t.designedTitle;
        document.querySelectorAll('.facts__title--low')[0].textContent = t.designedText;
        document.querySelectorAll('.facts__link')[0].textContent = t.designedLink;
        document.querySelectorAll('.facts__title')[1].textContent = t.lunaTitle;
        document.querySelectorAll('.facts__title--low')[1].textContent = t.lunaText;
        document.querySelectorAll('.facts__link')[1].textContent = t.lunaLink;
        document.querySelectorAll('.characteristics__description')[0].textContent = t.wireless;
        document.querySelectorAll('.characteristics__description')[3].textContent = t.multiroomSystem;
        document.querySelectorAll('.characteristics__description')[4].textContent = t.partyMode;
        document.querySelectorAll('.characteristics__description')[5].textContent = t.meshnet;
        document.querySelectorAll('.characteristics__title')[1].textContent = t.appFeatures;
        document.querySelectorAll('.characteristics__description')[6].textContent = t.musicSchedule;
        document.querySelectorAll('.characteristics__description')[7].textContent = t.wakeUp;
        document.querySelectorAll('.characteristics__description')[8].textContent = t.detectionAuto;
        document.querySelectorAll('.characteristics__description')[9].textContent = t.colorWheel;
        document.querySelectorAll('.characteristics__title')[2].textContent = t.soundMusic;
        document.querySelectorAll('.characteristics__description')[10].textContent = t.basePower;
        document.querySelectorAll('.characteristics__description')[11].textContent = t.digitalAudio;
        document.querySelectorAll('.characteristics__description')[12].textContent = t.stereoPairing;
        document.querySelectorAll('.characteristics__description')[13].textContent = t.frequencySound;
        document.querySelectorAll('.characteristics__description')[14].textContent = t.streams;
        document.querySelectorAll('.characteristics__description')[15].textContent = t.autoMusic;
        document.querySelector('.connection__button').textContent = t.send;
        document.querySelector('.links__copyright').textContent = t.allRights;
        document.querySelector('#email').setAttribute('placeholder', t.emailPlaceholder);
        document.querySelector('#message').setAttribute('placeholder', t.messagePlaceholder);
        document.querySelectorAll('.icon--switcher button').forEach((btn)=>{
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }
    document.querySelectorAll('.icon--switcher button').forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            setLanguage(btn.dataset.lang);
        });
    });
});
const slides = document.querySelectorAll('.slide');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const indicatorLeft = document.getElementById('indicator-left');
const indicatorRight = document.getElementById('indicator-right');
let current = 0;
function showSlide(index) {
    slides.forEach((s, i)=>{
        s.classList.remove('active', 'prev', 'next');
        if (i === index) s.classList.add('active');
        else if (i < index) s.classList.add('prev');
        else s.classList.add('next');
    });
    indicatorLeft.textContent = `${String(index + 1).padStart(2, '0')} `;
    indicatorRight.textContent = `/ 0${slides.length}`;
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
}
prev.addEventListener('click', ()=>{
    if (current > 0) {
        current--;
        showSlide(current);
    }
});
next.addEventListener('click', ()=>{
    if (current < slides.length - 1) {
        current++;
        showSlide(current);
    }
});
showSlide(current);
const form = document.getElementById('contactForm');
const inputs = form.querySelectorAll('input, textarea');
const button = form.querySelector('button');
function checkValidity() {
    if (form.checkValidity()) {
        button.disabled = false;
        button.classList.add('active');
    } else {
        button.disabled = true;
        button.classList.remove('active');
    }
}
inputs.forEach((input0)=>{
    input0.addEventListener('input', checkValidity);
});

//# sourceMappingURL=Kickstarter.f75de5e1.js.map
