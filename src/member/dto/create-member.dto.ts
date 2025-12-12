import { IsIn, IsNumber, IsPositive, IsString, Min } from "class-validator";

export class CreateMemberDto {
    @IsString({message:"이름 넣으라공"})
    name:string;
    @IsNumber()
    @IsPositive()
    @Min(25)
    age:number;
    @IsIn(["골키퍼","수비수","미드필더","공격수"])
    position:("골키퍼"|"수비수"|"미드필더"|"공격수")[];
}
