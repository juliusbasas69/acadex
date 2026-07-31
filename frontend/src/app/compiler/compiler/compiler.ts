import { AfterViewInit, Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-compiler',
  templateUrl: './compiler.html',
  styleUrl: './compiler.css',
})
export class Compiler implements AfterViewInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const monaco = await import('monaco-editor');

      monaco.editor.create(document.getElementById('editor')!, {
        value: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Acadex");
    }
}`,
        language: 'java',
        theme: 'vs-dark',
        automaticLayout: true,

        minimap: {
          enabled: false,
        },

        fontSize: 14,

        wordWrap: 'on',
      });
    }
  }
}
