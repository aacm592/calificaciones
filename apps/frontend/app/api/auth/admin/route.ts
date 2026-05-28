import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { usuario, password } = body;

    const validUser = process.env.ADMIN_USERNAME;
    const validPass = process.env.ADMIN_PASSWORD;

    if (usuario === validUser && password === validPass) {
      // En un sistema real aquí se firmaría un JWT.
      // Por simplicidad, devolveremos un flag de éxito.
      return NextResponse.json({ success: true, message: 'Autenticación exitosa' }, { status: 200 });
    }

    return NextResponse.json({ success: false, message: 'Credenciales inválidas' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Error en el servidor' }, { status: 500 });
  }
}