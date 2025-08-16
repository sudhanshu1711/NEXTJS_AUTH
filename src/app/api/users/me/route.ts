import {connect} from '@/dbConfig/dbConfig';
import User from '@/models/userModel';
import { NextResponse,NextRequest } from 'next/server';
import { getDataFromToken } from '@/helpers/getDataFromToken';

connect()

export async function POST(request: NextRequest){
        const userId  = getDataFromToken(request)
       const user = User.findOne({_id: userId}).select('-password')
       if(!user){
           return NextResponse.json({error: "User not found"}, {status: 404})
       }
       return NextResponse.json({user, success: true}, {status: 200})
}