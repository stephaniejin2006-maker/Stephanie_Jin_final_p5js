class particle{

    constructor(posX, posY, diam){

        this.x = posX;
        this.y = posY;


        this.d = diam;


        this.r = 255;
        this.g = 255;
        this.b = 255;

        this.r2 = random(106,255);
        this.g2 = random(141,255);
        this.b2 = random(218,255);

        //Noise initial pos
        //for x
        this.nPos1 = random(-1000,1000);
        //for y
        this.nPos2 = random(-1000,1000);


    }

    display(a)
    {

        strokeWeight(0.05);
        stroke(this.r2,this.g2,this.b2);
        fill(this.r, this.g, this.b,a);
        circle(this.x, this.y, this.d);
        

    }

    update(nSpeed){

        let xNoise = noise(this.nPos1 += nSpeed);
        let yNoise = noise(this.nPos2 += nSpeed);

        let xMove = map(xNoise,0,1,0,width);
        let yMove = map(yNoise,0,1,0,height);

        this.x = xMove;
        this.y = yMove;

    }


}