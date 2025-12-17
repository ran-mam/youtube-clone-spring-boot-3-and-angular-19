import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment/environment';
import { Post } from '../../modal/postReq';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private readonly http = inject(HttpClient);

  getAllPost() {
    return this.http.get(`${environment.api_url}/api/post`);
  }

  getAllPostBySelf(page : number, size : number) :Observable<any> {
    return this.http.get(`${environment.api_url}/api/post/self?page=${page}&size=${size}`);
  }

  getById(id: number) {
    return this.http.get(`${environment.api_url}/api/post/${id}`);
  }

  addPost(post: Post, image?: File, video?: File) {
    const formData = new FormData();
    formData.append('post', new Blob([JSON.stringify(post)], { type: 'application/json' }));
    if (image) formData.append('fileImg', image);
    if (video) formData.append('fileVideo', video);
    return this.http.post(`${environment.api_url}/api/post/add`, formData);
  }

  update(id: number, req: any) {
    return this.http.put(`${environment.api_url}/api/post/${id}/update`, req);
  }

  delete(id: number) {
    return this.http.delete(`${environment.api_url}/api/post/${id}/delete`);
  }
}
