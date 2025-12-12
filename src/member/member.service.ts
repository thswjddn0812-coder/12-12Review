import { Injectable } from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Member } from './entities/member.entity';

@Injectable()
export class MemberService {
    members:Member[]=[
      {id:1,name:"박여준",age:29,position:["골키퍼"],registerDate:new Date("2019-01-01")}
    ];
  create(createMemberDto: CreateMemberDto) {
  this.members.push({id:this.members.length+1, registerDate:new Date(), ...createMemberDto});
    return '멤버가 추가되었습니다.';
  }

  findAll() {
    return `This action returns all member`;
  }

  findOne(id: number) {
    return `This action returns a #${id} member`;
  }

  update(id: number, updateMemberDto: UpdateMemberDto) {
    return `This action updates a #${id} member`;
  }

  remove(id: number) {
    return `This action removes a #${id} member`;
  }
}
