function Animal(legs){
    this.legs = legs;
}

Animal.prototype.walk = function(){
    console.log("walking on " + this.legs+" legs")
}

function Bird(legs){
    Animal.call(this, legs)
}

Bird.prototype = Object.create(Animal.prototype)

Bird.prototype.constructor = Bird

Bird.prototype.fly = function(){
    console.log("bird can fly too")
}

const pigeon = new Bird(2)

pigeon.walk();
pigeon.fly();