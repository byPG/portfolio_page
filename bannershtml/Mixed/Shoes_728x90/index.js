(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.bg = function() {
	this.initialize(img.bg);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,728,500);


(lib.fond = function() {
	this.initialize(img.fond);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,728,500);


(lib.hero = function() {
	this.initialize(img.hero);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,728,500);


(lib.logo = function() {
	this.initialize(img.logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1513,1039);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.white = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");
	this.shape.setTransform(150,150);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.white, new cjs.Rectangle(0,0,300,300), null);


(lib.txt5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D95840").s().p("AgIA9IAAhqIgnAAIAAgPIBfAAIAAAPIgoAAIAABqg");
	this.shape.setTransform(132.125,35.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D95840").s().p("AgHA9IAAh5IAPAAIAAB5g");
	this.shape_1.setTransform(124.825,35.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D95840").s().p("AgkA9IAAh5IBKAAIAAAPIg6AAIAAAiIAqAAIAAANIgqAAIAAA7g");
	this.shape_2.setTransform(118.55,35.125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D95840").s().p("AgdAuQgOgSAAgcQAAgaAPgSQAOgSAWAAQAUAAALAHIgFAOQgIgGgRAAQgPAAgKAOQgKAOAAAUQAAAVAKANQAKANAPAAQARAAAJgMIAJAMQgOAPgXAAQgXAAgNgRg");
	this.shape_3.setTransform(103.375,35.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D95840").s().p("AgjA9IAAh5IBHAAIAAAPIg3AAIAAAiIAnAAIAAANIgnAAIAAAsIA2AAIAAAPg");
	this.shape_4.setTransform(94.075,35.125);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D95840").s().p("AglA9IAAh5IBKAAIAAAPIg5AAIAAAiIAqAAIAAANIgqAAIAAA7g");
	this.shape_5.setTransform(85.3,35.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D95840").s().p("AAYA+Iggg0IgRgBIAAA1IgRAAIAAh5IANgBIARgBQArAAAAAjQAAAMgHAJQgHAIgKADIAkA4gAgZgsIAAAnIALABQAOAAAHgEQAHgFAAgNQAAgKgHgFQgHgEgQAAIgJABg");
	this.shape_6.setTransform(76.025,35.05);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D95840").s().p("AgjA9IAAh5IBHAAIAAAPIg3AAIAAAiIAnAAIAAANIgnAAIAAAsIA2AAIAAAPg");
	this.shape_7.setTransform(66.175,35.125);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D95840").s().p("AglA9IAAh4IAXgBQA0AAAAAjQAAAoguAAIgMgBIAAAvgAgUgsIAAAsIALAAQAeAAAAgXQAAgWggAAIgJABg");
	this.shape_8.setTransform(56.825,35.075);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D95840").s().p("AAYA+Iggg0IgRgBIAAA1IgRAAIAAh5IANgBIARgBQArAAAAAjQAAAMgHAJQgHAIgKADIAkA4gAgZgsIAAAnIALABQAOAAAHgEQAHgFAAgNQAAgKgHgFQgHgEgQAAIgJABg");
	this.shape_9.setTransform(42.425,35.05);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#D95840").s().p("AgfA0QgLgKAAgTIAAhUIARAAIAABSQAAAMAHAHQAHAHALAAQAMAAAHgHQAHgHAAgMIAAhSIARAAIAABUQAAASgMALQgLAKgUAAQgUAAgLgKg");
	this.shape_10.setTransform(31.325,35.225);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D95840").s().p("AglAtQgNgSAAgbQAAgaAOgSQANgSAWAAQAZAAANAQQAOARAAAdQAAAdgOARQgNARgZAAQgXAAgNgSgAgYgiQgIAMAAAWQAAAUAIAOQAIAOAPAAQAQAAAJgNQAJgNAAgWQAAgvgiAAQgPAAgIANg");
	this.shape_11.setTransform(20.125,35.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#D95840").s().p("AgHA9IAAg3IgohCIARAAIAeA1IAeg1IASAAIgnBCIAAA3g");
	this.shape_12.setTransform(9.55,35.125);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D95840").s().p("AgqA9IAAh4IAfgBQAYAAAPAPQAPAQAAAaQgBBAg7AAgAgZgsIAABZIAOABQARAAAJgNQAKgNAAgWQAAgrglAAIgNABg");
	this.shape_13.setTransform(-5.35,35.075);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D95840").s().p("AAlA9Ig+hXIAABWIgQAAIAAh4IAHAAIA8BSIAAhSIAQAAIAAB5g");
	this.shape_14.setTransform(-16.225,35.2);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D95840").s().p("AgHA9IAAh5IAPAAIAAB5g");
	this.shape_15.setTransform(-24.025,35.125);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#D95840").s().p("AgkA9IAAh5IBJAAIAAAPIg5AAIAAAiIAqAAIAAANIgqAAIAAA7g");
	this.shape_16.setTransform(-30.3,35.125);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#D95840").s().p("AAcA+IgchTIgbBTIgFAAIgmh7IARAAIAYBVIAbhVIAFAAIAaBUIAZhUIASAAIgmB7g");
	this.shape_17.setTransform(164.2,15.45);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D95840").s().p("AgjA9IAAh5IBHAAIAAAPIg3AAIAAAiIAnAAIAAANIgnAAIAAAsIA2AAIAAAPg");
	this.shape_18.setTransform(152.725,15.375);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#D95840").s().p("AAlA+Ig+hYIAABWIgQAAIAAh5IAHAAIA8BUIAAhUIAQAAIAAB7g");
	this.shape_19.setTransform(142.475,15.45);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#D95840").s().p("AggAuQgPgRAAgdQAAgbAQgRQAQgSAaAAQAUAAALALIgHANQgMgJgMAAQgTAAgLANQgLAOAAAVQAAAVALANQALANASAAQANAAAJgIIAAgdIgSAAIAAgNIAiAAIAAA0QgGAGgMADQgMAEgMAAQgYAAgOgRg");
	this.shape_20.setTransform(125.9,15.375);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#D95840").s().p("AAlA+Ig+hYIAABWIgQAAIAAh5IAHAAIA8BUIAAhUIAQAAIAAB7g");
	this.shape_21.setTransform(115.075,15.45);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#D95840").s().p("AgHA9IAAh5IAPAAIAAB5g");
	this.shape_22.setTransform(107.275,15.375);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#D95840").s().p("AAaA9IAAg7Ig0AAIAAA7IgQAAIAAh5IAQAAIAAAxIA0AAIAAgxIARAAIAAB5g");
	this.shape_23.setTransform(99.375,15.375);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#D95840").s().p("AgIA9IAAhqIgnAAIAAgPIBfAAIAAAPIgoAAIAABqg");
	this.shape_24.setTransform(88.875,15.375);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#D95840").s().p("AgjA9IAAh5IBHAAIAAAPIg3AAIAAAiIAnAAIAAANIgnAAIAAAsIA2AAIAAAPg");
	this.shape_25.setTransform(79.725,15.375);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#D95840").s().p("AgBA+IgbhPIgOBNIgQAAIAXh5IAHAAIAcBYIAbhYIAHAAIAZB5IgQAAIgOhNIgbBPg");
	this.shape_26.setTransform(68.925,15.45);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#D95840").s().p("AglAtQgNgSAAgbQAAgaAOgSQANgSAWAAQAZAAANARQAOAQAAAdQAAAdgOARQgNARgZAAQgXAAgNgSgAgYgiQgIANAAAVQAAAUAIAOQAIAOAPAAQAQAAAJgNQAJgNAAgWQAAgvgiAAQgPAAgIANg");
	this.shape_27.setTransform(57.175,15.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#D95840").s().p("AghA3IAGgPQAFADAHADQAHACAFAAQAJAAAGgFQAGgGAAgIQAAgGgDgFQgEgGgMgGIgKgEQgMgFgFgIQgFgIAAgLQAAgOAKgJQAJgJAOAAQAUAAAIAHIgFAOQgDgCgHgDQgHgCgFAAQgIAAgFAFQgFAFAAAHQAAAFACAEQACAEADACIAMAHIAKAFQAMAFAFAIQAFAIAAANQAAAOgLAJQgLAKgRAAQgQAAgMgIg");
	this.shape_28.setTransform(47.325,15.375);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#D95840").s().p("AglAtQgNgSAAgbQAAgaAOgSQANgSAWAAQAZAAANARQAOAQAAAdQAAAdgOARQgNARgZAAQgXAAgNgSgAgYgiQgIANAAAVQAAAUAIAOQAIAOAPAAQAQAAAJgNQAJgNAAgWQAAgvgiAAQgPAAgIANg");
	this.shape_29.setTransform(37.575,15.35);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#D95840").s().p("AgIA9IAAhqIgnAAIAAgPIBfAAIAAAPIgoAAIAABqg");
	this.shape_30.setTransform(26.925,15.375);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#D95840").s().p("AAlA+Ig+hYIAABWIgQAAIAAh5IAHAAIA8BUIAAhUIAQAAIAAB7g");
	this.shape_31.setTransform(16.625,15.45);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#D95840").s().p("AgHA9IAAh5IAPAAIAAB5g");
	this.shape_32.setTransform(8.825,15.375);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#D95840").s().p("AglA9IAAh4IAXgBQA0AAAAAjQAAAoguAAIgMgBIAAAvgAgUgsIAAAsIALAAQAeAAAAgXQAAgWggAAIgJABg");
	this.shape_33.setTransform(-3.125,15.325);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#D95840").s().p("AgjA9IAAh5IBHAAIAAAPIg3AAIAAAiIAnAAIAAANIgnAAIAAAsIA2AAIAAAPg");
	this.shape_34.setTransform(-12.375,15.375);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#D95840").s().p("AgIA9IAAhqIgnAAIAAgPIBfAAIAAAPIgoAAIAABqg");
	this.shape_35.setTransform(-22.175,15.375);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#D95840").s().p("AghA3IAGgPQAFADAHADQAHACAFAAQAJAAAGgFQAGgGAAgIQAAgGgDgFQgEgGgMgGIgKgEQgMgFgFgIQgFgIAAgLQAAgOAKgJQAJgJAOAAQAUAAAIAHIgFAOQgDgCgHgDQgHgCgFAAQgIAAgFAFQgFAFAAAHQAAAFACAEQACAEADACIAMAHIAKAFQAMAFAFAIQAFAIAAANQAAAOgLAJQgLAKgRAAQgQAAgMgIg");
	this.shape_36.setTransform(-31.225,15.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt5, new cjs.Rectangle(-37.3,3.5,211,43.5), null);


(lib.txt3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D95840").s().p("AgbAjQgNgMAAgWQAAgVAOgNQALgMAPAAQAUAAAKALQALAKAAARQAAAFgCAEIg/AAQAAAPAJAIQAHAIALAAQAOAAAJgIIAHAMQgEADgIACQgJAEgMAAQgPAAgMgLgAgQgZQgGAHgBAJIAwAAQAAgJgGgHQgHgHgLAAQgJAAgIAHg");
	this.shape.setTransform(192.1,13.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D95840").s().p("AgbA0QgLgMAAgVQAAgTAMgOQAMgOAQABQAOAAAHAGIAAgpIAQAAIAAB8IgQAAIAAgHQgIAJgPgBQgRABgKgMgAgNgFQgIAJAAAOQAAAgAcABQAEAAAFgDQAFgCACgDIAAgxQgGgIgLgBQgLAAgIAKg");
	this.shape_1.setTransform(182.475,11.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D95840").s().p("AgCA9IAAhKIgNAAIAAgOIAbAAIAABYgAAAgsQgDgCAAgFQAAgEADgCQABgDAEAAQAFAAACADQADACABAEQgBAFgDACQgCADgFAAQgEAAgBgDg");
	this.shape_2.setTransform(175.35,11.825);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D95840").s().p("AgaAtIAAhYIAQAAIAAAPQAJgQAQAAIAMABIgHAQQgFgEgFAAQgIAAgGAIQgGAHAAALIAAAyg");
	this.shape_3.setTransform(170.475,13.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D95840").s().p("AgKAyQgHgIAAgMIAAgyIgKAAIAAgMIAKAAIAAgTIAQgGIAAAZIAXAAIAAAMIgXAAIAAArQAAAMACAEQAEAFAIABQAHAAAGgEIACAOQgKADgLgBQgKAAgHgHg");
	this.shape_4.setTransform(163.3,12.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D95840").s().p("AghA3IAGgPQAFADAHADQAHACAFAAQAJAAAGgFQAGgGAAgIQAAgGgDgFQgEgGgMgGIgKgEQgMgFgFgIQgFgIAAgLQAAgOAKgJQAJgJAOAAQAUAAAIAHIgFAOQgDgCgHgDQgHgCgFAAQgIAAgFAFQgFAFAAAHQAAAFACAEQACAEADACIAMAHIAKAFQAMAFAFAIQAFAIAAANQAAAOgLAJQgLAKgRAAQgQAAgMgIg");
	this.shape_5.setTransform(155.675,11.875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D95840").s().p("AgfAwQAKAAAHgFQAIgFAAgGQAAgIgEgGIgGgSIgYg9IAQAAIAZBEIAXhEIARAAIgmBnQgDAIgIAGQgKAGgNAAg");
	this.shape_6.setTransform(142.3,15.25);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D95840").s().p("AgaAtIAAhYIAQAAIAAAPQAJgQAQAAIAMABIgHAQQgFgEgFAAQgIAAgGAIQgGAHAAALIAAAyg");
	this.shape_7.setTransform(135.425,13.425);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D95840").s().p("AgbAjQgNgMAAgWQAAgVANgNQAMgMAQAAQASAAAMALQAKAKAAARQAAAFgBAEIg/AAQAAAPAIAIQAIAIALAAQANAAAJgIIAGAMQgDADgHACQgKAEgLAAQgRAAgLgLgAgPgZQgHAHgBAJIAwAAQAAgJgGgHQgHgHgKAAQgKAAgHAHg");
	this.shape_8.setTransform(126.9,13.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D95840").s().p("AgCAtIgmhZIASAAIAWA9IAYg9IARAAIgoBZg");
	this.shape_9.setTransform(118.075,13.575);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#D95840").s().p("AgjA9IAAh5IBHAAIAAAPIg3AAIAAAiIAnAAIAAANIgnAAIAAAsIA2AAIAAAPg");
	this.shape_10.setTransform(109.675,11.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D95840").s().p("AgaAtIAAhYIAQAAIAAAPQAJgQAQAAIAMABIgHAQQgFgEgFAAQgIAAgGAIQgGAHAAALIAAAyg");
	this.shape_11.setTransform(97.025,13.425);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#D95840").s().p("AgdAhQgKgMAAgVQAAgUALgMQALgNARAAQATAAALAMQAKAMAAAVQAAAWgLAMQgLAMgSAAQgSAAgLgNgAgQgXQgHAIAAAPQAAAhAXAAQALABAGgKQAGgIAAgQQAAgggXAAQgKAAgGAJg");
	this.shape_12.setTransform(88.575,13.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D95840").s().p("AglA9IAAh5IBLAAIAAAPIg6AAIAAAiIAqAAIAAANIgqAAIAAA7g");
	this.shape_13.setTransform(80.1,11.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D95840").s().p("AgbA0QgLgMAAgVQAAgTAMgOQAMgOAQABQAOAAAHAGIAAgpIAQAAIAAB8IgQAAIAAgHQgIAJgPgBQgRABgKgMgAgNgFQgIAJAAAOQAAAgAcABQAEAAAFgDQAFgCACgDIAAgxQgGgIgLgBQgLAAgIAKg");
	this.shape_14.setTransform(65.025,11.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D95840").s().p("AgbAjQgNgMAAgWQAAgVANgNQAMgMAPAAQAUAAALALQAKAKAAARQAAAFgBAEIhAAAQAAAPAJAIQAHAIAMAAQANAAAJgIIAHAMQgEADgHACQgKAEgMAAQgQAAgLgLgAgQgZQgGAHgBAJIAwAAQAAgJgGgHQgHgHgLAAQgJAAgIAHg");
	this.shape_15.setTransform(55.95,13.5);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#D95840").s().p("AAUAtIAAgyQAAgPgFgFQgEgGgKAAQgEAAgGADQgGADgDAFIAABBIgQAAIAAhYIALAAIAFAMQAIgNAQAAQAdAAAAAjIAAA2g");
	this.shape_16.setTransform(46.625,13.425);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#D95840").s().p("AgTA+QgKgEgFgEIAIgNQAOAKALAAQAKAAAGgEQAHgEAAgFQAAgLgQAAIgJABIgKACQgUAAABgPQgBgEAFgEQAFgDAGgCQgTgIAAgVQAAgOAKgKQAKgJAOAAQAMAAAHAGIAIgKIAKAKIgJAHQAGAIAAANQAAANgJAJQgHAIgOACIgNABIgFACQgFABAAADQAAADAJAAIALgBIAKgBQANAAAIAGQAHAGAAALQAAANgLAHQgLAIgQAAQgJAAgJgDgAgOgpQgGAGAAAIQAAAJAGAGQAEAGAJAAQAHAAAFgGQAFgGAAgJQAAgIgFgGQgGgGgGAAQgJAAgEAGg");
	this.shape_17.setTransform(37.8,14.975);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D95840").s().p("AgCA9IAAhKIgNAAIAAgOIAbAAIAABYgAAAgsQgDgCAAgFQAAgEADgCQACgDADAAQAFAAACADQADACAAAEQAAAFgDACQgCADgFAAQgDAAgCgDg");
	this.shape_18.setTransform(30.8,11.825);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#D95840").s().p("AgcAnIAFgPQANAJAJAAQANAAAAgMQAAgJgNgHIgPgGIgGgGQgDgDgBgEQgCgDABgFQgBgLAJgGQAHgGAMAAQAKAAAPAGIgFAPQgJgIgKAAQgEAAgEADQgEADAAAEQAAAIAKAEIAKAGQALAEAEAFQAFAHAAAJQAAALgJAIQgIAGgNAAQgOAAgNgHg");
	this.shape_19.setTransform(25.15,13.5);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#D95840").s().p("AgbAjQgNgMAAgWQAAgVANgNQAMgMAQAAQASAAAMALQAKAKAAARQAAAFgBAEIg/AAQAAAPAIAIQAIAIALAAQANAAAJgIIAGAMQgDADgHACQgKAEgLAAQgRAAgLgLgAgPgZQgHAHgBAJIAwAAQAAgJgGgHQgHgHgKAAQgKAAgHAHg");
	this.shape_20.setTransform(17.1,13.5);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#D95840").s().p("AgqA9IAAh4IAegBQAZAAAPAPQAPAQAAAaQAABAg8AAgAgZgsIAABZIAOABQAQAAAKgNQAKgNAAgWQAAgrgmAAIgMABg");
	this.shape_21.setTransform(7.5,11.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt3, new cjs.Rectangle(0,0,198.9,23.8), null);


(lib.txt2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D95840").s().p("AgKAyQgHgIAAgMIAAgyIgKAAIAAgMIAKAAIAAgTIAQgGIAAAZIAXAAIAAAMIgXAAIAAArQAAAMACAEQAEAFAJABQAGAAAGgEIACAOQgKADgLgBQgJAAgIgHg");
	this.shape.setTransform(155.3,12.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D95840").s().p("AgaAtIAAhYIAQAAIAAAPQAJgQAQAAIAMABIgHAQQgFgEgFAAQgIAAgGAIQgGAHAAALIAAAyg");
	this.shape_1.setTransform(149.125,13.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D95840").s().p("AgdAhQgKgMAAgVQAAgUALgMQALgNARAAQATAAALAMQAKAMAAAVQAAAWgLAMQgLAMgSAAQgSAAgLgNgAgQgXQgHAIAAAPQAAAhAXAAQALABAGgKQAGgIAAgQQAAgggXAAQgKAAgGAJg");
	this.shape_2.setTransform(140.675,13.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D95840").s().p("AgPA/IAAhLIgNAAIAAgNIANAAQAAgRAIgKQAHgKAPAAQAGAAAIADIgEAMQgFgCgEAAQgIAAgEAFQgEAGAAAIIAAAFIASAAIAAANIgSAAIAABLg");
	this.shape_3.setTransform(133.25,11.675);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D95840").s().p("AArAtIAAg3QABgVgTAAQgGAAgFAEQgEADgCAFIAABAIgPAAIAAg+QAAgGgFgEQgEgEgJAAQgFAAgFAEQgGADgBAFIAABAIgQAAIAAhYIAKAAIAFALQAKgMANAAQATAAAHAMQADgGAGgDQAIgDAIAAQANAAAIAIQAHAIAAAPIAAA6g");
	this.shape_4.setTransform(122.75,13.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D95840").s().p("AgdAhQgKgMAAgVQAAgUALgMQALgNARAAQATAAALAMQAKAMAAAVQAAAWgLAMQgLAMgSAAQgSAAgLgNgAgQgXQgHAIAAAPQAAAhAXAAQALABAGgKQAGgIAAgQQAAgggXAAQgKAAgGAJg");
	this.shape_5.setTransform(111.175,13.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D95840").s().p("AgdAuQgOgSAAgcQAAgaAPgSQAOgSAWAAQAUAAALAHIgFAOQgIgGgRAAQgPAAgKAOQgKAOAAAUQAAAVAKANQAKANAPAAQARAAAJgMIAJAMQgOAPgXAAQgXAAgNgRg");
	this.shape_6.setTransform(101.525,11.875);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D95840").s().p("AgKAyQgHgIAAgMIAAgyIgLAAIAAgMIALAAIAAgTIAPgGIAAAZIAYAAIAAAMIgYAAIAAArQAAAMAEAEQADAFAJABQAFAAAHgEIADAOQgKADgMgBQgKAAgHgHg");
	this.shape_7.setTransform(88.1,12.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D95840").s().p("AAUA/IAAg4QAAgJgGgGQgEgGgJAAQgFAAgFAEQgHADgCAFIAABBIgQAAIAAh9IAQAAIAAAvQACgFAIgDQAGgEAHAAQAOAAAJAJQAHAKABAPIAAA4g");
	this.shape_8.setTransform(79.95,11.675);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D95840").s().p("AgTA+QgKgEgFgEIAIgNQAOAKALAAQAKAAAGgEQAHgEAAgFQAAgLgQAAIgJABIgKACQgUAAABgPQgBgEAFgEQAFgDAGgCQgTgIAAgVQAAgOAKgKQAKgJAOAAQAMAAAHAGIAIgKIAKAKIgJAHQAGAIAAANQAAANgJAJQgHAIgOACIgNABIgFACQgFABAAADQAAADAJAAIALgBIAKgBQANAAAIAGQAHAGAAALQAAANgLAHQgLAIgQAAQgJAAgJgDgAgOgpQgGAGAAAIQAAAJAGAGQAEAGAJAAQAHAAAFgGQAFgGAAgJQAAgIgFgGQgGgGgGAAQgJAAgEAGg");
	this.shape_9.setTransform(71.1,14.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#D95840").s().p("AgCA9IAAhKIgNAAIAAgOIAbAAIAABYgAAAgsQgDgCAAgFQAAgEADgCQACgDADAAQAFAAACADQADACAAAEQAAAFgDACQgCADgFAAQgDAAgCgDg");
	this.shape_10.setTransform(64.1,11.825);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D95840").s().p("AgbAjQgNgMAAgWQAAgVANgNQAMgMAPAAQAUAAALALQAKAKAAARQAAAFgBAEIhAAAQAAAPAJAIQAHAIAMAAQANAAAJgIIAHAMQgEADgHACQgKAEgMAAQgQAAgLgLgAgQgZQgGAHgBAJIAwAAQAAgJgGgHQgHgHgLAAQgJAAgIAHg");
	this.shape_11.setTransform(57.3,13.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#D95840").s().p("AAaAtIgag7IgZA7IgEAAIgghZIARAAIATA5IAYg5IADAAIAYA5IAUg5IAQAAIggBZg");
	this.shape_12.setTransform(46.375,13.575);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D95840").s().p("AgKAyQgHgIAAgMIAAgyIgLAAIAAgMIALAAIAAgTIAPgGIAAAZIAYAAIAAAMIgYAAIAAArQAAAMAEAEQADAFAJABQAFAAAHgEIADAOQgKADgMgBQgKAAgHgHg");
	this.shape_13.setTransform(36.8,12.35);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D95840").s().p("AAUA/IAAg4QAAgJgGgGQgEgGgJAAQgFAAgFAEQgHADgCAFIAABBIgQAAIAAh9IAQAAIAAAvQACgFAIgDQAGgEAHAAQAOAAAJAJQAHAKABAPIAAA4g");
	this.shape_14.setTransform(28.65,11.675);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D95840").s().p("AgTA+QgKgEgFgEIAIgNQAOAKALAAQAKAAAGgEQAHgEAAgFQAAgLgQAAIgJABIgKACQgUAAABgPQgBgEAFgEQAFgDAGgCQgTgIAAgVQAAgOAKgKQAKgJAOAAQAMAAAHAGIAIgKIAKAKIgJAHQAGAIAAANQAAANgJAJQgHAIgOACIgNABIgFACQgFABAAADQAAADAIAAIAMgBIAKgBQANAAAIAGQAHAGAAALQAAANgLAHQgLAIgQAAQgJAAgJgDgAgOgpQgGAGAAAIQAAAJAGAGQAEAGAJAAQAHAAAFgGQAFgGAAgJQAAgIgFgGQgGgGgGAAQgJAAgEAGg");
	this.shape_15.setTransform(19.8,14.975);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#D95840").s().p("AgCA9IAAhKIgNAAIAAgOIAbAAIAABYgAAAgsQgDgCAAgFQAAgEADgCQACgDADAAQAFAAACADQADACAAAEQAAAFgDACQgCADgFAAQgDAAgCgDg");
	this.shape_16.setTransform(12.8,11.825);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#D95840").s().p("AgjA9IAAh5IARAAIAABqIA2AAIAAAPg");
	this.shape_17.setTransform(6.825,11.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt2, new cjs.Rectangle(0,0,160.8,23.8), null);


(lib.txt1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// CITROËN c3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#252D33").s().p("AgJBHIAAhAIguhOIAUAAIAjA/IAjg/IAVAAIguBOIAABAg");
	this.shape.setTransform(148.225,13.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#252D33").s().p("AAlBIIgKgdIg0AAIgKAdIgXAAIA6iQIAEAAIA2CQgAgUAcIApAAIgUg+g");
	this.shape_1.setTransform(136.65,13.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#252D33").s().p("AAhBIIghhhIggBhIgGAAIgtiQIAUAAIAdBjIAfhjIAGAAIAfBjIAehjIAUAAIgtCQg");
	this.shape_2.setTransform(122.225,13.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#252D33").s().p("AAcBIIglg9IgVgBIAAA+IgTAAIAAiOIAPAAIAVgBQAyAAAAApQAAANgIALQgJAKgLACIApBCgAgeg0IAAAuIAOABQAQAAAIgFQAIgGAAgPQABgMgJgFQgIgFgTAAIgLABg");
	this.shape_3.setTransform(102.6,13.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#252D33").s().p("AgkA9QgNgMAAgWIAAhjIATAAIAABhQAAANAJAJQAIAIANAAQAOAAAIgIQAJgIAAgOIAAhhIATAAIAABjQAAAVgNANQgOAMgXAAQgXAAgNgMg");
	this.shape_4.setTransform(89.525,13.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#252D33").s().p("AgsA1QgOgVAAghQAAgfAPgUQAQgVAaAAQAdAAAPATQAQATABAiQgBAjgQAUQgPAUgdAAQgbAAgQgVgAgdgoQgJAOAAAZQAAAZAJAQQAKAQASAAQATAAAKgPQALgPAAgbQAAg2goAAQgSgBgKAQg");
	this.shape_5.setTransform(76.3,13.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#252D33").s().p("AgJBHIAAhAIguhOIAUAAIAjA/IAjg/IAVAAIguBOIAABAg");
	this.shape_6.setTransform(63.875,13.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#252D33").s().p("AgqBHIAAiOIBVAAIAAASIhBAAIAAAoIAuAAIAAAPIguAAIAAA0IBAAAIAAARg");
	this.shape_7.setTransform(47.125,13.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#252D33").s().p("AgDBIIg1iQIAVAAIAkBpIAjhpIAVAAIgzCQg");
	this.shape_8.setTransform(35.575,13.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#252D33").s().p("AgrA1QgQgVABghQAAgfAPgUQAPgVAbAAQAcAAAQATQARATgBAiQABAjgRAUQgQAUgcAAQgbAAgPgVgAgdgoQgJAOAAAZQAAAZAJAQQAKAQASAAQATAAALgPQAKgPAAgbQAAg2goAAQgSgBgKAQg");
	this.shape_9.setTransform(22.95,13.65);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#252D33").s().p("AgBBIIghhcIgQBaIgTAAIAbiOIAJAAIAhBoIAghoIAJAAIAdCOIgTAAIgRhaIggBcg");
	this.shape_10.setTransform(9.15,13.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt1, new cjs.Rectangle(0,0,156.1,27.3), null);


(lib.roadsBottom = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A4/NjIAA7FMAx/AAAIAAbFg");
	mask.setTransform(160,86.7);

	// roadsBottom
	this.instance = new lib.fond();
	this.instance.setTransform(0,-77,0.5,0.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.roadsBottom, new cjs.Rectangle(0,0,320,173), null);


(lib.roads = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A3bGgIAAs/MAu3AAAIAAM/g");
	mask.setTransform(150,41.6);

	// Layer_1
	this.instance = new lib.fond();
	this.instance.setTransform(0,0,0.5,0.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.roads, new cjs.Rectangle(0,0,300,83.2), null);


(lib.logo_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.logo();
	this.instance.setTransform(-21,-69,0.1421,0.142);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_1, new cjs.Rectangle(-21,-69,215,147.6), null);


(lib.hero_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.hero();
	this.instance.setTransform(68,37,0.4066,0.4065);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hero_1, new cjs.Rectangle(68,37,296,203.3), null);


(lib.cta = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAXAoIglgxIAAAwIgOAAIAAhOIAHAAIAkAvIAAgvIAOAAIAABPg");
	this.shape.setTransform(123.925,18.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgZAeQgIgMAAgSQAAgRAJgLQAJgMAPAAQAQAAAJALQAJAKAAATQAAASgJALQgJAMgRAAQgQAAgIgLgAgOgUQgFAIAAAMQAAANAFAIQAEAHAJAAQAKAAAFgHQAGgIAAgNQAAgbgUAAQgJAAgFAHg");
	this.shape_1.setTransform(116.375,18.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgGAnIAAhNIANAAIAABNg");
	this.shape_2.setTransform(111,18.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgHAnIAAhBIgZAAIAAgMIBAAAIAAAMIgZAAIAABBg");
	this.shape_3.setTransform(106.05,18.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgUAeQgJgLAAgTQAAgQAKgMQAKgMAPAAQAOAAAIAGIgGALQgFgEgKAAQgJAAgGAIQgGAIAAAMQAAAMAFAIQAGAHAJAAQALAAAGgIIAHAMQgJAJgQAAQgQAAgJgLg");
	this.shape_4.setTransform(99.375,18.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgYAnIAAhNIAxAAIAAAMIgjAAIAAASIAZAAIAAALIgZAAIAAAYIAiAAIAAAMg");
	this.shape_5.setTransform(93.025,18.775);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgYAnIAAhNIAOAAIAABBIAjAAIAAAMg");
	this.shape_6.setTransform(86.875,18.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgYAnIAAhNIAOAAIAABBIAjAAIAAAMg");
	this.shape_7.setTransform(80.775,18.775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgZAeQgIgMAAgSQAAgRAJgLQAJgMAPAAQAQAAAJALQAJAKAAATQAAASgJALQgJAMgRAAQgQAAgIgLgAgOgUQgFAIAAAMQAAANAFAIQAEAHAJAAQAKAAAFgHQAGgIAAgNQAAgbgUAAQgJAAgFAHg");
	this.shape_8.setTransform(73.625,18.775);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgUAeQgJgLAAgTQAAgQAKgMQAKgMAPAAQAOAAAIAGIgGALQgFgEgKAAQgJAAgGAIQgGAIAAAMQAAAMAFAIQAGAHAJAAQALAAAGgIIAHAMQgJAJgQAAQgQAAgJgLg");
	this.shape_9.setTransform(66.425,18.775);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgYAnIAAhNIAxAAIAAAMIgjAAIAAASIAZAAIAAALIgZAAIAAAYIAiAAIAAAMg");
	this.shape_10.setTransform(56.775,18.775);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AAOAoIgUghIgJAAIAAAhIgOAAIAAhOIAJAAIANgBQAdAAAAAXQAAAHgFAGQgEAFgGACIAXAkgAgPgaIAAAWIAGAAQAJAAADgCQAEgDAAgHQAAgGgEgCQgEgCgJAAIgFAAg");
	this.shape_11.setTransform(50.575,18.725);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgZAeQgIgMAAgSQAAgRAJgLQAJgMAPAAQAQAAAJALQAJAKAAATQAAASgJALQgJAMgRAAQgQAAgIgLgAgOgUQgFAIAAAMQAAANAFAIQAEAHAJAAQAKAAAFgHQAGgIAAgNQAAgbgUAAQgJAAgFAHg");
	this.shape_12.setTransform(42.875,18.775);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgYAnIAAhNIAOAAIAABBIAjAAIAAAMg");
	this.shape_13.setTransform(36.175,18.775);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgZAnIAAhNIAQgBQASAAAIAGQAJAGAAAMQAAAagfAAIgGgBIAAAdgAgLgaIAAAZIAFABQAJAAAEgEQAFgDAAgHQAAgMgTAAIgEAAg");
	this.shape_14.setTransform(29.875,18.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AARAnIgRgcIgRAcIgPAAIAYgoIgWglIAOAAIAQAaIARgaIAOAAIgZAmIAbAng");
	this.shape_15.setTransform(23.175,18.775);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgYAnIAAhNIAxAAIAAAMIgjAAIAAASIAZAAIAAALIgZAAIAAAYIAiAAIAAAMg");
	this.shape_16.setTransform(16.925,18.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#D95840").s().p("AnsDIQhTAAg7g7Qg6g6AAhTQAAhSA6g7QA7g6BTAAIPZAAQBTAAA7A6QA6A7AABSQAABTg6A6Qg7A7hTAAg");
	this.shape_17.setTransform(69.325,20);

	this.timeline.addTween(cjs.Tween.get(this.shape_17).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta, new cjs.Rectangle(0,0,138.7,40), null);


(lib.bg_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bg();
	this.instance.setTransform(-89,174,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bg_1, new cjs.Rectangle(-89,174,364,250), null);


(lib.stripes = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// hero
	this.hero = new lib.hero_1();
	this.hero.name = "hero";
	this.hero.setTransform(0.2,-0.1,1,1,0,0,0,0.2,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.hero).wait(1));

	// roadsTop
	this.roadsTop = new lib.roads();
	this.roadsTop.name = "roadsTop";
	this.roadsTop.setTransform(182,125,1,1,0,0,0,182,125);

	this.timeline.addTween(cjs.Tween.get(this.roadsTop).wait(1));

	// roadsBottom
	this.roadsBottom = new lib.roadsBottom();
	this.roadsBottom.name = "roadsBottom";
	this.roadsBottom.setTransform(182,163.5,1,1,0,0,0,182,86.5);

	this.timeline.addTween(cjs.Tween.get(this.roadsBottom).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.stripes, new cjs.Rectangle(0,0,364,250.4), null);


(lib.aniBox = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// stripesGuide
	this.stripesGuide = new lib.stripes();
	this.stripesGuide.name = "stripesGuide";
	this.stripesGuide.setTransform(23,-125.65,1.7311,1.7313,0,0,0,0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.stripesGuide).wait(1));

	// stripes
	this.stripes = new lib.stripes();
	this.stripes.name = "stripes";
	this.stripes.setTransform(22.9,-198.1,2.1919,2.1632,0,0,0,0.7,-0.7);

	this.timeline.addTween(cjs.Tween.get(this.stripes).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.aniBox, new cjs.Rectangle(21.4,-196.6,797.8000000000001,541.7), null);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var aniBox = this.aniBox;
		var stripes = aniBox.stripes;
		var stripesGuide = aniBox.stripesGuide;
		var hero = aniBox.stripes.hero;
		var roadsTop = aniBox.stripes.roadsTop;
		var roadsBottom = aniBox.stripes.roadsBottom;
		
		var bg = this.bg;
		var white = this.white;
		
		var txt1 = this.txt1;
		var txt2 = this.txt2;
		var txt3 = this.txt3;
		var txt4 = this.txt4;
		var txt5 = this.txt5;
		
		var h = lib.properties.height;
		var w = lib.properties.width;
		
		var cta = this.cta;
		
		
		stage.on("drawstart", initializedClips, this, true);
		function initializedClips() { }
		
		
		//MASK START
		var toMask = [
			//WPISUJEMY OBIEKTY MASKOWANE PO PRZECINKU
			roadsBottom, roadsTop,txt2,txt3
		];
		
		function makeTxtsMask(){
		
		 for (var i = 0; i < toMask.length; i++) {
			 
			var txtMask = new createjs.Shape();
			txtMask.graphics.beginStroke("1px solid #ccc").drawRect(0, 0, (toMask[i].nominalBounds.width * toMask[i].scaleX), (toMask[i].nominalBounds.height * toMask[i].scaleY));
		
				toMask[i].mask = txtMask;
				toMask[i].mask.regX = toMask[i].regX * toMask[i].scaleX;
				toMask[i].mask.regY = toMask[i].regY * toMask[i].scaleY;
				toMask[i].mask.x = toMask[i].x;
				toMask[i].mask.y = toMask[i].y;
			 
				//toMask[i].parent.addChild(txtMask); // Also made visible
			}
		}
		makeTxtsMask();
		//MASK END
		
		
		this.tl = tl = new TimelineMax({onStart:getTime, repeat: 1, repeatDelay:4.5});
		function getTime(){
			console.log(tl.duration());
		}
		
		counter = 0;
		
		tl
			.set([stripesGuide],{visible:false})
			.set([roadsBottom.mask], {rotation:"54", scaleY:2.2, scaleX:2.2, x:"-="+w})
			
			.add("frame1", "+=0")
			.from(bg, .3, {alpha:0, ease: Power1.easeOut}, "frame1")
		
			.add("frame2", "frame1+=.1")
			.from([roadsTop.mask], 1, {y:"-="+h, ease: Power1.In}, "frame2")
			.to([roadsBottom.mask], 6, {x:"+="+w, scaleY:4.2, scaleX:4.2, ease: Power2.easeOut}, "frame2+=.85")
			 .from([hero], .5, {x:"-="+30, y:"+="+10, scaleX: .8, scaleY:.8, alpha:0, ease: Sine.easeInOut}, "frame2+=1.5")
		
			.add("frame3", "frame2+=2")
			.to([stripes], .5,{x: stripesGuide.x, y: stripesGuide.y, scaleX: stripesGuide.scaleX, scaleY: stripesGuide.scaleY , ease: Sine.easeInOut}, "frame3")
			.from(white, .5, {x:w, ease: Sine.easeInOut}, "frame3")
			.from([txt1, txt2], .5, {y: "+=50", alpha: 0,  ease: Power2.easeOut}, "frame3+=.1")
		
			.add("frame4", "frame3+=2")
			.to([txt2.mask], .5, {y:"-="+30, alpha:0,  ease: Power2.easeOut}, "frame4")
			.from([txt3], .5, {y: "+=50", alpha: 0,  ease: Power2.easeOut}, "frame4")
			
			.add("frame5","frame4+=3")
			.to([txt3.mask], .5, {y:"-="+50, alpha:0,  ease: Power2.easeOut}, "frame5")
			.from([txt5], .5, {y: "+="+h, alpha: 0,  ease: Power2.easeOut}, "frame5+=.3")	
			.from([cta], .5, {alpha: 0, scaleY: 0, ease: Power2.easeOut}, "frame5+=.6")
			.from([txt4, details], .5, {y: "+="+h, alpha: 0,  ease: Power2.easeOut}, "frame5+=.9")
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// cta
	this.cta = new lib.cta();
	this.cta.name = "cta";
	this.cta.setTransform(625.55,46.3,0.7934,0.7884,0,0,0,70,20.2);

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(1));

	// logo
	this.logo = new lib.logo_1();
	this.logo.name = "logo";
	this.logo.setTransform(67.4,77.25,0.439,0.4384,0,0,0,132.8,28.9);

	this.timeline.addTween(cjs.Tween.get(this.logo).wait(1));

	// txt5
	this.txt5 = new lib.txt5();
	this.txt5.name = "txt5";
	this.txt5.setTransform(540.2,78.05,0.6677,0.6267,0,0,0,176.8,74.4);

	this.timeline.addTween(cjs.Tween.get(this.txt5).wait(1));

	// txt3
	this.txt3 = new lib.txt3();
	this.txt3.name = "txt3";
	this.txt3.setTransform(526.55,39.8,0.8546,0.8703,0,0,0,152.1,13.1);

	this.timeline.addTween(cjs.Tween.get(this.txt3).wait(1));

	// txt2
	this.txt2 = new lib.txt2();
	this.txt2.name = "txt2";
	this.txt2.setTransform(398.8,28.7,0.8724,0.8654,0,0,0,0.4,0.2);

	this.timeline.addTween(cjs.Tween.get(this.txt2).wait(1));

	// txt1
	this.txt1 = new lib.txt1();
	this.txt1.name = "txt1";
	this.txt1.setTransform(398,10.9,0.791,0.778,0,0,0,0.5,1);

	this.timeline.addTween(cjs.Tween.get(this.txt1).wait(1));

	// white
	this.white = new lib.white();
	this.white.name = "white";
	this.white.setTransform(386.7,0,1.138,0.3,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.white).wait(1));

	// aniBox
	this.aniBox = new lib.aniBox();
	this.aniBox.name = "aniBox";
	this.aniBox.setTransform(62.05,54.95,0.5,0.5,0,0,0,150.1,138.6);

	this.timeline.addTween(cjs.Tween.get(this.aniBox).wait(1));

	// bg
	this.bg = new lib.bg_1();
	this.bg.name = "bg";
	this.bg.setTransform(178,-62.65,2,0.36);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(361.7,-67.6,366.3,225.9);
// library properties:
lib.properties = {
	id: '1C1E05274011C24EBDE45892271DAE73',
	width: 728,
	height: 90,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"bg.jpg", id:"bg"},
		{src:"fond.jpg", id:"fond"},
		{src:"hero.png", id:"hero"},
		{src:"logo.png", id:"logo"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['1C1E05274011C24EBDE45892271DAE73'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;