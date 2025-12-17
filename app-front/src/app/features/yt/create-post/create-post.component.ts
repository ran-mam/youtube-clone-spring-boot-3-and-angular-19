import { Component } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PostService } from '../../../core/service/post.service';
import { Post } from '../../../modal/postReq';

@Component({
  selector: 'app-create-post',
  imports: [FormsModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.scss'
})
export class CreatePostComponent {
    postForm!: FormGroup;
    selectedFileImage !: File;
    selectedFileVideo !: File;
    imagePreview !: string | ArrayBuffer | null;
    videoPreview !: string | ArrayBuffer | null;
  
    post: Post = {
      title: '',
      description: '',
      postStatus: '',
    };
  
    postStatus = [
      { value : 'PUBLIC', inner : 'public' },
      { value : 'PRIVATE', inner : 'private' },
      { value : 'DISABLE', inner : 'disable' }
    ];
  
    constructor(
      private router: Router,
      private postService: PostService
    ) { }
  
    ngOnInit(): void {
  
    }
  
    submitPost() {
      this.postService.addPost(this.post, this.selectedFileImage, this.selectedFileVideo).subscribe({
        next: (res) => {
          this.router.navigateByUrl('main/self-post');
        }, error: (err) => {
          console.log(err)
        }
      })
    }
  
    previewImage() {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      }
      reader.readAsDataURL(this.selectedFileImage);
    }
  
    previewVideo() {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      }
      reader.readAsDataURL(this.selectedFileVideo);
    }
  
    onFileChangeImg(event: any) {
      const file = event.target.files[0];
      if (file) this.selectedFileImage = file;
    }
  
    onFileChangeVideo(event: any) {
      const file = event.target.files[0];
      if (file) this.selectedFileVideo = file;
    }
}
