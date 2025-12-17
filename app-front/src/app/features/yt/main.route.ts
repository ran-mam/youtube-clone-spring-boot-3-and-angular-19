import { Routes } from '@angular/router';
import { AbonnementsComponent } from './abonnements/abonnements.component';
import { AllAbonnementsComponent } from './all-abonnements/all-abonnements.component';
import { HistoryComponent } from './history/history.component';
import { HomeComponent } from './home/home.component';
import { MainComponent } from './main.component';
import { PlaylistComponent } from './playlist/playlist.component';
import { PostDetailComponent } from './post-detail/post-detail.component';
import { ProductDetail } from './product-detail/product-detail';
import { Product } from './product/product';
import { SelfPostComponent } from './self-post/self-post.component';
import { SelfComponent } from './self/self.component';
import { ShortComponent } from './short/short.component';
import { VideoLikeComponent } from './video-like/video-like.component';
import { AddPostComponent } from './add-post/add-post.component';

export const mainRoute: Routes = [
    {
        path: '',
        component: MainComponent,
        children: [
            { path: 'home', component: HomeComponent },
            { path: 'post/:id', component: PostDetailComponent },
            { path: 'short', component: ShortComponent },
            { path: 'abonnements', component: AbonnementsComponent },
            { path: 'all-abonnements', component: AllAbonnementsComponent },
            { path: 'history', component: HistoryComponent },
            { path: 'playlist', component: PlaylistComponent },
            { path: 'self-post', component: SelfPostComponent },
            {
                path: 'self-post', children: [
                    { path: 'add-post', component: AddPostComponent },
                ]
            },
            { path: 'video-like', component: VideoLikeComponent },
            { path: 'self', component: SelfComponent },
            { path: 'list-product', component: Product },
            { path: 'product/:id', component: ProductDetail }
        ]
    },

]