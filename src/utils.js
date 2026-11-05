module.exports = {
	runCustomTrace: function (loop, loopMode, position, direction) {
		let self = this

		const length = self.customTracePresetArray.length

		//check that the position is still within the bounds of the array
		if (position > length - 1 || position < 0) {
			//we've reached the bounds of the array, so check the loop mode to know what to do next
			if (loopMode == 'pendulum') {
				//which bound did we hit, bounce back from it
				if (position > length - 1) {
					direction = 'backward'
					position = Math.max(length - 2, 0)
				} else {
					direction = 'forward'
					position = Math.min(1, length - 1)
				}
			} else {
				direction = 'forward'
				position = 0
			}
		}

		let presetObj = self.customTracePresetArray[position]

		if (!presetObj) {
			return
		}

		let cmd = 'p=' + presetObj.preset //preset
		cmd += '&p.ptztime=' + presetObj.time
		self.sendCmd(self.controlCommand, cmd)

		self.data.presetLastUsed = presetObj.preset

		//now determine if we need to loop or not, and if so, wait for the preset to finish and then loop
		if (self.customTraceLoop == true) {
			//hasn't been stopped by the stop action
			if (!loop) {
				self.customTraceMovesLeft--
			}

			if (loop || self.customTraceMovesLeft > 0) {
				//get the next position
				if (direction == 'forward') {
					position++
				} else {
					position--
				}

				self.customTraceLoopInterval = setTimeout(
					self.runCustomTrace.bind(self),
					presetObj.time + 100,
					loop,
					loopMode,
					position,
					direction,
				)
			} else {
				//all repeats done
				self.customTraceLoop = false
				self.log('info', 'Custom Trace finished.')
			}
		}

		self.checkVariables()
		self.checkFeedbacks()
	},

	stopCustomTrace: function () {
		let self = this

		if (self.customTraceLoop == true) {
			//this is really just for the log
			self.log('info', 'Stopping Custom Trace.')
		}

		//clear the interval anyway
		self.customTraceLoop = false
		self.customTraceMovesLeft = 0
		clearTimeout(self.customTraceLoopInterval)
		self.customTraceLoopInterval = undefined

		//any manual move or stop also ends a running "Motion Between Two Presets" loop
		self.stopMotionLoop()
	},

	stopMotionLoop: function () {
		let self = this

		if (self.motionLoopTimer) {
			self.log('info', 'Stopping Preset Motion loop.')
			clearTimeout(self.motionLoopTimer)
			self.motionLoopTimer = undefined
		}
	},
}
