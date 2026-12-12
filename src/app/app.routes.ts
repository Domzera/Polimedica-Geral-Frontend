import { Routes } from '@angular/router';
import { RoteiroHome } from "./roteiro/roteiro-home/roteiro-home";
import { VendasHome } from "./vendas/vendas-home/vendas-home";
import { RoteiroAdd } from "./roteiro/roteiro-add/roteiro-add";
import { RoteiroPrint} from "./roteiro/roteiro-print/roteiro-print";
import { RoteiroFechar } from "./roteiro/roteiro-fechar/roteiro-fechar";
import { RoteiroReagendar} from "./roteiro/roteiro-reagendar/roteiro-reagendar";
import { RoteiroEditar } from './roteiro/roteiro-editar/roteiro-editar';
import { VendasAdd } from './vendas/vendas-add/vendas-add';
import { MetaAdd } from './vendas/meta-add/meta-add'

export const routes: Routes = [
        { path: 'roteiro', component: RoteiroHome },
        { path: 'vendas', component: VendasHome },
        { path: 'roteiro/adicionar', component: RoteiroAdd },
        { path: 'roteiro/imprimir', component: RoteiroPrint },
        { path: 'roteiro/fechar', component: RoteiroFechar },
        { path: 'roteiro/reagendar/:id', component: RoteiroReagendar },
        { path: 'roteiro/editar/:id', component: RoteiroEditar},
        { path: 'vendas/adicionar', component: VendasAdd},
        { path: 'vendas/meta', component:MetaAdd}
];
