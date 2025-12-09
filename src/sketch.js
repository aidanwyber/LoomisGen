export const sketchSeed = async sketch => {
	const catalyst = sketch.catalyst;

	sketch.setup = async () => {
		sketch.frameRate(5);
	};

	sketch.draw = () => {
		sketch.background(255);
		catalyst.attemptDrawBackdrop();
		//

		sketch.resetMatrix();
		sketch.translate(sketch.width / 2, sketch.height / 2);
		sketch.scale(1, -1);

		sketch.strokeWeight(4);
		sketch.strokeCap(sketch.ROUND);
		sketch.strokeJoin(sketch.ROUND);
		sketch.stroke('#0074FF');

		const R = Math.min(sketch.width, sketch.height) * 0.5 * 0.75;
		sketch.translate(0, sketch.height * (0.5 - 0.1) - R);

		sketch.noFill();
		sketch.circle(0, 0, R * 2);

		const r = R * (3 / 5);
		sketch.circle(0, 0, r * 2);

		// cross
		sketch.line(-r, 0, r, 0);
		sketch.line(0, -r, 0, r);

		const yEye = -r / 4;
		const yNoseLip = -r;
		const yMouth = -R; // yNoseLip - (R - r) / 2;
		const yChin = -R - (R - r);

		// helper lines
		sketch.line(R, 0, R, yChin); // front of face
		sketch.line(r, 0, R, 0); // brow
		sketch.line(0, yEye, R, yEye); // eye
		sketch.line(0, yChin, R, yChin); // chin

		// browline & eye socket
		sketch.beginShape();
		sketch.vertex(R, 0);
		const d0 = -yEye / 2;
		sketch.bezierVertex(R - d0, d0, r + d0, 0, r, yEye / 2);
		sketch.vertex((r + R) / 2, yEye * 2);
		sketch.endShape();

		// top eyelid
		sketch.beginShape();
		sketch.vertex(sketch.lerp(r, R, 0.5 + 0.25), 0.6 * yEye);
		sketch.bezierVertex(
			sketch.lerp(r, R, 0.5 + 0.125),
			0,
			sketch.lerp(r, R, 0.5 + 0.05),
			yEye / 5,
			sketch.lerp(r, R, 0.5 - 0.2),
			yEye / 2
		);
		sketch.endShape();

		// frontal face curve
		const d1 = R / 16;
		const frontFace = {
			x1: R,
			y1: 0,
			x2: R + d1,
			y2: yEye * 1.75,
			x3: R + d1 * 2,
			y3: (yNoseLip + yMouth) / 2,
			x4: R,
			y4: yChin,
		};
		const ffX = t =>
			sketch.bezierPoint(
				frontFace.x1,
				frontFace.x2,
				frontFace.x3,
				frontFace.x4,
				t
			);
		const ffY = t =>
			sketch.bezierPoint(
				frontFace.y1,
				frontFace.y2,
				frontFace.y3,
				frontFace.y4,
				t
			);

		sketch.beginShape();
		sketch.vertex(frontFace.x1, frontFace.y1);
		sketch.bezierVertex(
			frontFace.x2,
			frontFace.y2,
			frontFace.x3,
			frontFace.y3,
			frontFace.x4,
			frontFace.y4
		);
		sketch.endShape();

		const xNoseLip = ffX(yNoseLip / yChin + 0.06);
		const xMouth = ffX(yMouth / yChin + 0.06);

		sketch.line(0, yNoseLip, xNoseLip, yNoseLip); // noseLip
		sketch.line(0, yMouth, xMouth, yMouth); // mouth

		const xNoseBridge = R - -yEye / 3;
		const yNoseBridge = yEye * (2 / 3);
		const xNoseMid = ffX(0.3);
		const yNoseMid = ffY(0.3);
		const xNoseTip = xNoseMid + (xNoseMid - xNoseBridge) * 1.5;
		const yNoseTip = sketch.lerp(yNoseMid, yNoseLip, 2 / 3);

		// nose
		sketch.beginShape();
		sketch.curveVertex(R, 0);
		sketch.curveVertex(R, 0);
		sketch.curveVertex(xNoseBridge, yNoseBridge);
		sketch.curveVertex(xNoseMid, yNoseMid);
		sketch.curveVertex(xNoseTip, yNoseTip);
		sketch.curveVertex(xNoseLip, yNoseLip);
		sketch.curveVertex(xNoseLip, yNoseLip);
		sketch.endShape();

		// upper lip
		const d2 = d1;
		const xUpperLip = xNoseLip + d2;
		const yUpperLip = yMouth + d2;
		const xLowerLip = xMouth + d2;
		const yLowerLip = yMouth - d2;
		sketch.beginShape();
		sketch.vertex(xNoseLip, yNoseLip);
		sketch.quadraticVertex(
			(xNoseLip + xUpperLip) * 0.5,
			(yNoseLip + yUpperLip) * 0.5 - d2 / 2,
			xUpperLip,
			yUpperLip
		);
		sketch.endShape();

		sketch.beginShape();
		sketch.vertex(xUpperLip, yUpperLip);
		sketch.bezierVertex(xMouth, yMouth);
		sketch.endShape();

		//
		catalyst.attemptDrawOverlay();

		sketch.noLoop();
	};
};
