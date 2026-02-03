import React, { createContext, useState, useContext } from 'react';

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    const [services, setServices] = useState([
        {
            icon: 'FileText',
            name: "Land Records",
            nameBn: "ভূমি রেকর্ড",
            desc: "Apply for mutation, namjari, and land tax payment.",
            descBn: "নামজারি, খাজনা এবং ভূমি কর পরিশোধের জন্য আবেদন করুন।"
        },
        {
            icon: 'UserCheck',
            name: "Passport",
            nameBn: "পাসপোর্ট",
            desc: "New application, renewal, and correction services.",
            descBn: "নতুন আবেদন, নবায়ন এবং সংশোধনী সেবা।"
        },
        {
            icon: 'Truck',
            name: "Transport & Driving",
            nameBn: "পরিবহন ও ড্রাইভিং",
            desc: "License application, vehicle registration, and fitness check.",
            descBn: "লাইসেন্স আবেদন, যানবাহন নিবন্ধন এবং ফিটনেস চেক।"
        },
        {
            icon: 'Lightbulb',
            name: "Utilities",
            nameBn: "ইউটিলিটি",
            desc: "Electricity, gas, and water connection requests.",
            descBn: "বিদ্যুৎ, গ্যাস এবং পানি সংযোগের অনুরোধ।"
        },
        {
            icon: 'Shield',
            name: "Police Clearance",
            nameBn: "পুলিশ ক্লিয়ারেন্স",
            desc: "Online application for verified police clearance report.",
            descBn: "যাচাইকৃত পুলিশ ক্লিয়ারেন্স রিপোর্টের জন্য অনলাইন আবেদন।"
        }
    ]);

    const addService = (newService) => {
        setServices([...services, newService]);
    };

    return (
        <GlobalContext.Provider value={{ services, addService }}>
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobal = () => useContext(GlobalContext);
