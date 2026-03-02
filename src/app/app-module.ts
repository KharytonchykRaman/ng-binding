import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Calculator } from './calculator/calculator';
import { AiEasyChat } from './ai-easy-chat/ai-easy-chat';
import { AiChat } from './ai-chat/ai-chat';
import { Catalog } from './catalog/catalog';
import { Navigator } from './navigator/navigator';
import { Calorizator } from './calorizator/calorizator';

@NgModule({
  declarations: [App, Calculator, AiEasyChat, AiChat, Catalog, Navigator, Calorizator],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
