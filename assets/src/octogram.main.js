import {isAndroid} from "./octogram.utils.js";
import * as translations from "./octogram.translations.js";
import * as changelog from "./octogram.changelog.js";
import * as dcStatus from "./octogram.dcstatus.js";
import * as privacyPolicy from "./octogram.privacy.js";
import * as homePage from "./octogram.home.js";
import * as errorPage from "./octogram.errorpage.js";

window.addEventListener('DOMContentLoaded', () => {
	const REDIRECT_URIS = [
		{
			paths: ['/apkpure'],
			url: 'https://apkpure.com/octogram/it.octogram.android'
		},
		{
			paths: ['/playstore', '/ps', '/google'],
			url: 'https://play.google.com/store/apps/details?id=it.octogram.android'
		},
		{
			paths: ['/telegram', '/tg'],
			url: 'https://t.me/octogramapp'
		},
		{
			paths: ['/github', '/gh'],
			url: 'https://github.com/octogramapp'
		},
		{
			paths: ["/ghi", "/ghissue", "/gh_i", "/gh_issue"],
			url: 'https://github.com/OctoGramApp/OctoGram/issues/new/choose'
		},
		{
			paths: ['/translation', '/translate'],
			url: 'https://crowdin.com/project/octogram'
		},
		{
			paths: ['/website_translate', '/web_translate'],
			url: 'https://crowdin.com/project/octogram-website'
		},
	];

	const redirect = REDIRECT_URIS.find((x) => x.paths.includes(window.location.pathname));
	if (redirect) {
		window.location.replace(redirect.url);
		return;
	}

	document.body.classList.toggle('disable-blur', isAndroid());

	const splashScreen = document.querySelector('body > .splash');
	const splashScreenPromise = Promise.all(splashScreen.getAnimations({ subtree: true }).map((animation) => animation.finished));

	Promise.all([
		translations.load(),
		splashScreenPromise
	]).then(() => {
		splashScreen.classList.add('disappear');
		splashScreen.addEventListener('transitionend', () => splashScreen.remove(), { once: true });

		switch(window.location.pathname) {
			case '/changelog.html':
			case '/changelog':
				changelog.init();
				break;
			case '/dcstatus.html':
			case '/dcstatus':
			case '/dc':
				dcStatus.init();
				break;
			case '/privacy.html':
			case '/privacy':
				privacyPolicy.init();
				break;
			case '/dcterms.html':
			case '/dcterms':
				privacyPolicy.init(true);
				break;
			case '/':
				homePage.init();
				break;
			default:
				errorPage.init();
		}
	});
});