import { Routes } from '@angular/router';
import { Variable } from './components/variable/variable';
import { DataBuinding } from './components/data-buinding/data-buinding';
import { Contact } from './components/contact/contact';
import { NotFound } from './components/not-found/not-found';
import { ControlFlow } from './components/control-flow/control-flow';
import { Directives } from './components/directives/directives';
import { App } from './app';
import { ShoppingCart } from './components/shopping-cart/shopping-cart';

export const routes: Routes = [
    // {
    //     path: '',
    //     redirectTo: 'directives',
    //     pathMatch: 'full'
    // },
    {
        path: '/',
        component: App
    },
    {
        path: 'variable',
        component: Variable
    },
    {
        path: 'databuinding',
        component: DataBuinding
    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'control-flow',
        component: ControlFlow
    },
    {
        path: 'directives',
        component: Directives
    },
    {
        path: 'shop',
        component: ShoppingCart
    },
    {
        path: '**',
        component: NotFound
    }
];
