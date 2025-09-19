import {getRequestConfig} from 'next-intl/server';
import {locales} from '../i18n';
 
export default getRequestConfig(async ({requestLocale}) => {
  // This can be `await requestLocale` in async components
  let locale = await requestLocale;
  
  // Validate that the incoming `locale` parameter is valid
  if (!locale || !locales.includes(locale as any)) {
    locale = 'en';
  }
 
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});