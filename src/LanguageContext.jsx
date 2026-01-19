import React, {createContext, useState, useContext} from 'react';
import { translations } from './translations';

const LanguageContext = createContext()

export function LanguageProvider({children}) {
    const[language, setLanguage] = useState('pt')
    const toggleLanguage = () => {
        setLanguage((prev) => (prev=== 'pt'? 'en' : 'pt'))
    }

return(
<LanguageContext.Provider value={{
    texts: translations[language],toggleLanguage
}}>
    {children}
</LanguageContext.Provider>)

}

export function useLanguage(){
    return useContext(LanguageContext);
}