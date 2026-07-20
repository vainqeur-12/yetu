import { Type } from "@angular/core";

export interface TenantG {
    titre:string;
    component: Type<any>;
    formGroup:string;
}

export interface Tenant {
    id: number;
    raison_soxiale: string;
    slug: string;
    email: string;
    telephone: string;
    static:TenantStatus;
    is_active: boolean;
    configuration: settingstenants;
    data:datalink
}
export interface TenantPlan {
    id: number;
    name: string,
    slug: string,
    description: string,
    highlight: string,
    price: number,
    currency: string,
    interval: string,
    trial_days: number,
    stripe_price_id: string,
    stripe_product_id: string,
    features:{
    },
    limits:{
    },
    sort_order: number,
    is_active: boolean,
    is_featured: boolean,
    is_recommended: boolean,
    badge: string,
    badge_color: string,
    button_text:string,
    metadata:{

    }

}

export interface vendor_requests{
    shop_name:string,
    shop_slug: string,
    shop_description: string,
    contact_email: string,
    contact_phone: string, 
}

export enum TenantStatus {
    actif = 'actif',
    inactif = 'inactif',
    en_attente = 'en_attente',
}

export interface settingstenants {
        country: string;
        street: string;
        city: string;
        state: string;
        zip: string;
}

export interface datalink{
    socialLinkF:string;
    socialLinkI:string;
    socialLinkT:string;
}
