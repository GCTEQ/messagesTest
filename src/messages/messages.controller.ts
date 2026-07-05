import { Controller, Get, Post,Body, Param,NotFoundException } from '@nestjs/common';
import { CreateMessageDTO } from './dtos/create-message.dto';
import { MessagesService } from './messages.service';


@Controller('messages')
export class MessagesController {

    constructor(public messagesService:MessagesService)
    {

    }
@Get()
listmessages(){
return this.messagesService.findAll();
}
@Post()
createmessage(@Body() body: CreateMessageDTO){
    return this.messagesService.create(body.content);
    console.log(body);


}
@Get('/:id')
    async getMessage(@Param('id') id: string){
    const message = await this.messagesService.findOne(id);
    console.log (id);
    if (!message)
    {
        throw new NotFoundException('message no found');
    }
    return message;
}

}
