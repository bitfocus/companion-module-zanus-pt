let { resolveSeries } = require('./models.js')
const c = require('./choices.js')

module.exports = {
	initVariables: function () {
		let self = this

		let variables = []

		const SERIES = resolveSeries(self)

		variables.push({ variableId: 'series', name: 'Device Series' })
		variables.push({ variableId: 'model', name: 'Device Model' })

		variables.push({ variableId: 'cameraIP', name: 'Device IP' })
		variables.push({
			variableId: 'cameraIPLastOctet',
			name: 'Device IP Last Octet',
		})

		//System
		if (SERIES.variables.powerState == true) {
			variables.push({
				variableId: 'powerState',
				name: 'Power State Idle/Standby',
			})
		}
		if (SERIES.variables.cameraName == true) {
			variables.push({ variableId: 'cameraName', name: 'Device Name' })
		}
		if (SERIES.variables.tallyProgram == true) {
			variables.push({
				variableId: 'tallyProgram',
				name: 'Tally Program ON/OFF',
			})
		}
		if (SERIES.variables.tallyPreview == true) {
			variables.push({
				variableId: 'tallyPreview',
				name: 'Tally Preview ON/OFF',
			})
		}
		if (SERIES.variables.digitalZoom == true) {
			variables.push({
				variableId: 'digitalZoom',
				name: 'Digital Zoom ON/OFF',
			})
		}
		if (SERIES.variables.imageStabilization == true) {
			variables.push({
				variableId: 'imageStabilization',
				name: 'Image Stabilization ON/OFF',
			})
		}
		if (SERIES.variables.firmwareVersion == true) {
			variables.push({
				variableId: 'firmwareVersion',
				name: 'Firmware Version',
			})
		}
		if (SERIES.variables.protocolVersion == true) {
			variables.push({
				variableId: 'protocolVersion',
				name: 'Protocol Version',
			})
		}
		if (SERIES.variables.macAddress == true) {
			variables.push({ variableId: 'macAddress', name: 'MAC Address' })
		}

		//Zoom/Focus
		if (SERIES.variables.zoomSpeed == true) {
			variables.push({ variableId: 'zoomSpeed', name: 'Zoom Speed' })
		}
		if (SERIES.variables.zoomValue == true) {
			variables.push({ variableId: 'zoomValue', name: 'Zoom Value' })
		}
		if (SERIES.variables.focusSpeed == true) {
			variables.push({ variableId: 'focusSpeed', name: 'Focus Speed' })
		}
		if (SERIES.variables.focusValue == true) {
			variables.push({ variableId: 'focusValue', name: 'Focus Value' })
		}
		if (SERIES.variables.autoFocusMode == true) {
			variables.push({ variableId: 'autoFocusMode', name: 'Auto Focus Mode' })
		}

		//Pan/Tilt
		if (SERIES.variables.panTiltSpeedValue == true) {
			variables.push({
				variableId: 'panTiltSpeedValue',
				name: 'Pan/Tilt Speed Value',
			})
		}

		if (SERIES.variables.panTiltPosition == true) {
			variables.push({ variableId: 'panValue', name: 'Pan Position' })
			variables.push({ variableId: 'panMin', name: 'Pan Position Minimum' })
			variables.push({ variableId: 'panMax', name: 'Pan Position Maximum' })
			variables.push({ variableId: 'tiltValue', name: 'Tilt Position' })
			variables.push({ variableId: 'tiltMin', name: 'Tilt Position Minimum' })
			variables.push({ variableId: 'tiltMax', name: 'Tilt Position Maximum' })
		}

		//Exposure
		if (SERIES.variables.exposureMode == true) {
			variables.push({
				variableId: 'exposureShootingMode',
				name: 'Exposure Shooting Mode',
			})
			variables.push({ variableId: 'exposureMode', name: 'Exposure Mode' })
		}
		if (SERIES.variables.ae == true) {
			variables.push({
				variableId: 'aeGainLimitMax',
				name: 'AE Gain Limit Max',
			})
			variables.push({
				variableId: 'aeGainLimitMaxMin',
				name: 'AE Gain Limit Max Min',
			})
			variables.push({
				variableId: 'aeGainLimitMaxMax',
				name: 'AE Gain Limit Max Max',
			})
			variables.push({ variableId: 'aeBrightness', name: 'AE Brightness' })
			variables.push({ variableId: 'aePhotometry', name: 'AE Photometry' })
			variables.push({
				variableId: 'aeFlickerReduct',
				name: 'AE Flicker Reduct',
			})
			variables.push({ variableId: 'aeResp', name: 'AE Resp' })
		}
		if (SERIES.variables.shutterMode == true) {
			variables.push({ variableId: 'shutterMode', name: 'Shutter Mode' })
		}
		if (SERIES.variables.shutterValue == true) {
			variables.push({ variableId: 'shutterValue', name: 'Shutter Value' })
		}
		if (SERIES.variables.irisMode == true) {
			variables.push({ variableId: 'irisMode', name: 'Iris Mode' })
		}
		if (SERIES.variables.irisValue == true) {
			variables.push({ variableId: 'irisValue', name: 'Iris Value' })
		}
		if (SERIES.variables.gainMode == true) {
			variables.push({ variableId: 'gainMode', name: 'Gain Mode' })
		}
		if (SERIES.variables.gainValue == true) {
			variables.push({ variableId: 'gainValue', name: 'Gain Value' })
		}
		if (SERIES.variables.ndfilterValue == true) {
			variables.push({
				variableId: 'ndfilterValue',
				name: 'Neutral Density Value',
			})
		}
		if (SERIES.variables.pedestalValue == true) {
			variables.push({ variableId: 'pedestalValue', name: 'Pedestal Value' })
		}

		//White Balance
		if (SERIES.variables.whitebalanceMode == true) {
			variables.push({
				variableId: 'whitebalanceMode',
				name: 'White Balance Mode',
			})
		}
		if (SERIES.variables.kelvinValue == true) {
			variables.push({ variableId: 'kelvinValue', name: 'Kelvin Value' })
		}
		if (SERIES.variables.rGainValue == true) {
			variables.push({ variableId: 'rGainValue', name: 'Red Gain Value' })
		}
		if (SERIES.variables.bGainValue == true) {
			variables.push({ variableId: 'bGainValue', name: 'Blue Gain Value' })
		}

		//Other
		if (SERIES.variables.colorBars == true) {
			variables.push({ variableId: 'colorBars', name: 'Color Bars ON/OFF' })
		}

		//Recall Preset
		if (SERIES.variables.presetNames == true) {
			for (let i = 1; i <= 100; i++) {
				variables.push({
					variableId: 'presetname_' + i,
					name: 'Preset ' + i + ' Name',
				})
			}
		}
		if (SERIES.variables.presetLastUsed == true) {
			variables.push({
				variableId: 'presetLastUsed',
				name: 'Preset Last Used',
			})
			variables.push({
				variableId: 'presetLastUsedNumber',
				name: 'Preset Last Used Number',
			})
		}
		if (SERIES.variables.presetRecallMode == true) {
			variables.push({
				variableId: 'presetRecallMode',
				name: 'Preset Recall Mode',
			})
		}
		if (SERIES.variables.presetTimeValue == true) {
			variables.push({
				variableId: 'presetTimeValue',
				name: 'Preset Time Value',
			})
		}
		if (SERIES.variables.presetSpeedValue == true) {
			variables.push({
				variableId: 'presetSpeedValue',
				name: 'Preset Speed Value',
			})
		}

		self.setVariableDefinitions(variables)
	},

	checkVariables: function () {
		let self = this

		try {
			const SERIES = resolveSeries(self)

			const variableValues = {}

			variableValues.series = self.data.series
			variableValues.model = self.data.model

			//System
			variableValues.cameraName = self.data.cameraName
			variableValues.tallyProgram = self.data.tallyProgram
			variableValues.tallyPreview = self.data.tallyPreview
			variableValues.digitalZoom = self.data.digitalZoom
			variableValues.imageStabilization = self.data.imageStabilization
			variableValues.firmwareVersion = self.data.firmwareVersion
			variableValues.protocolVersion = self.data.protocolVersion
			variableValues.macAddress = self.data.macAddress

			//Zoom/Focus
			const rungLabel = (ladder, index) => (ladder[index] ?? ladder[ladder.length - 1]).label

			variableValues.zoomSpeed = rungLabel(
				c.CHOICES_ZOOM_SPEED_BUILD(self.data.zoomSpeedMin, self.data.zoomSpeedMax),
				self.zSpeedIndex,
			)
			variableValues.zoomValue = self.data.zoomValue
			variableValues.focusSpeed = rungLabel(
				c.CHOICES_FOCUS_SPEED_BUILD(self.data.focusSpeedMin, self.data.focusSpeedMax),
				self.fSpeedIndex,
			)
			variableValues.focusValue = self.data.focusValue
			variableValues.autoFocusMode = self.data.autoFocusMode

			//Pan/Tilt
			variableValues.panTiltSpeedValue = c.CHOICES_PT_SPEED_BUILD(self.data.panSpeedMin, self.data.panSpeedMax)[
				self.ptSpeedIndex
			].label

			if (SERIES.variables.panTiltPosition == true) {
				variableValues.panValue = self.data.panValue
				variableValues.panMin = self.data.panMin
				variableValues.panMax = self.data.panMax
				variableValues.tiltValue = self.data.tiltValue
				variableValues.tiltMin = self.data.tiltMin
				variableValues.tiltMax = self.data.tiltMax
			}

			//Exposure
			if (SERIES.variables.exposureShootingMode == true) {
				let index
				let exposureShootingModeValue = self.data.exposureShootingMode
				if (SERIES.actions.exposureShootingMode.dropdown) {
					index = SERIES.actions.exposureShootingMode.dropdown.findIndex(
						(EXPSHOOTINGMODE) => EXPSHOOTINGMODE.id == self.data.exposureShootingMode,
					)
					self.exposureShootingModeIndex = index
					let exposureShootingMode = SERIES.actions.exposureShootingMode.dropdown[self.exposureShootingModeIndex]
					if (exposureShootingMode) {
						exposureShootingModeValue = exposureShootingMode.label
					}
				} else {
					index = c
						.CHOICES_EXPOSURESHOOTINGMODES_OTHER()
						.findIndex((EXPSHOOTINGMODE) => EXPSHOOTINGMODE.id == self.data.exposureShootingMode)
					self.exposureShootingModeIndex = index
					let exposureShootingMode = SERIES.actions.exposureShootingMode.dropdown[self.exposureShootingModeIndex]
					if (exposureShootingMode) {
						exposureShootingModeValue = exposureShootingMode.label
					}
				}
				variableValues.exposureShootingMode = exposureShootingModeValue
			}

			if (SERIES.variables.exposureMode == true) {
				const dropdown = SERIES.actions.exposureMode.dropdown ?? c.CHOICES_EXPOSUREMODES_OTHER()
				const index = dropdown.findIndex((choice) => choice.id == self.data.exposureMode)
				if (index > -1) {
					self.exposureModeIndex = index
				}
				variableValues.exposureMode = dropdown[index]?.label ?? self.data.exposureMode
			}

			if (SERIES.variables.ae == true) {
				variableValues.aeGainLimitMax = self.data.aeGainLimitMax
				variableValues.aeGainLimitMaxMin = self.data.aeGainLimitMaxMin
				variableValues.aeGainLimitMaxMax = self.data.aeGainLimitMaxMax
				variableValues.aeBrightness = self.data.aeBrightness
				variableValues.aePhotometry = self.data.aePhotometry
				variableValues.aeFlickerReduct = self.data.aeFlickerReduct
				variableValues.aeResp = self.data.aeResp
			}

			if (SERIES.variables.shutterMode == true) {
				variableValues.shutterMode = self.data.shutterMode
			}

			if (SERIES.variables.shutterValue == true) {
				const dropdown = SERIES.actions.shutter.dropdown ?? c.CHOICES_SHUTTER_OTHER()
				const index = dropdown.findIndex((choice) => choice.id == self.data.shutterValue)
				if (index > -1) {
					self.shutterIndex = index
				}
				variableValues.shutterValue = dropdown[index]?.label ?? self.data.shutterValue
			}

			if (SERIES.variables.irisMode == true) {
				let value = self.data.irisMode

				if (self.data.irisMode === 'auto') {
					value = 'Auto'
				} else if (self.data.irisMode === 'manual') {
					value = 'Manual'
				}

				variableValues.irisMode = value
			}

			if (SERIES.variables.irisValue == true) {
				const dropdown = SERIES.actions.iris.dropdown ?? c.CHOICES_IRIS_OTHER()
				const index = dropdown.findIndex((choice) => choice.id == self.data.irisValue)
				if (index > -1) {
					self.irisIndex = index
				}
				variableValues.irisValue = dropdown[index]?.label ?? self.data.irisValue
			}

			if (SERIES.variables.gainMode == true) {
				let value = self.data.gainMode

				if (self.data.gainMode === 'auto') {
					value = 'Auto'
				} else if (self.data.gainMode === 'manual') {
					value = 'Manual'
				}

				variableValues.gainMode = value
			}

			if (SERIES.variables.gainValue == true) {
				const dropdown = SERIES.actions.gain.dropdown ?? c.CHOICES_GAIN_OTHER()
				const index = dropdown.findIndex((choice) => choice.id == self.data.gainValue)
				if (index > -1) {
					self.gainIndex = index
				}
				variableValues.gainValue = dropdown[index]?.label ?? self.data.gainValue
			}

			if (SERIES.variables.ndfilterValue == true) {
				const dropdown = SERIES.actions.ndfilter.dropdown ?? c.CHOICES_NDFILTER_OTHER
				const index = dropdown.findIndex((choice) => choice.id == self.data.ndfilterValue)
				if (index > -1) {
					self.ndfilterIndex = index
				}
				variableValues.ndfilterValue = dropdown[index]?.label ?? self.data.ndfilterValue
			}

			if (SERIES.variables.pedestalValue == true) {
				const dropdown = SERIES.actions.pedestal.dropdown ?? c.CHOICES_PEDESTAL_OTHER()
				const index = dropdown.findIndex((choice) => choice.id == self.data.pedestalValue)
				if (index > -1) {
					self.pedestalIndex = index
				}
				variableValues.pedestalValue = dropdown[index]?.label ?? self.data.pedestalValue
			}

			//White Balance
			if (SERIES.variables.whitebalanceMode == true) {
				let wbmode = SERIES.actions.whitebalanceMode.dropdown.find((WBMODE) => WBMODE.id == self.data.whitebalanceMode)
				if (wbmode) {
					let value = wbmode.label
					variableValues.whitebalanceMode = value
				}
			}

			if (SERIES.variables.kelvinValue == true) {
				let kelvin = SERIES.actions.kelvin.dropdown.find((KELVIN) => KELVIN.id == self.data.kelvinValue)
				if (kelvin) {
					let value = kelvin.label
					variableValues.kelvinValue = value
				}
			}

			if (SERIES.variables.rGainValue == true) {
				let rGain = SERIES.actions.rGain.dropdown.find((RGAIN) => RGAIN.id == self.data.rGainValue)
				if (rGain) {
					let value = rGain.label
					variableValues.rGainValue = value
				}
			}

			if (SERIES.variables.bGainValue == true) {
				let bGain = SERIES.actions.bGain.dropdown.find((BGAIN) => BGAIN.id == self.data.bGainValue)
				if (bGain) {
					let value = bGain.label
					variableValues.bGainValue = value
				}
			}

			variableValues.colorBars = self.data.colorBars

			//Recall Preset
			if (SERIES.variables.presetNames == true) {
				for (let i = 1; i <= 100; i++) {
					variableValues[`presetname_${i}`] = self.data[`presetname${i}`]
				}
			}

			if (SERIES.variables.presetLastUsed == true) {
				let indexLastUsed = c
					.CHOICES_PRESETS()
					.findIndex((PRESETLASTUSED) => PRESETLASTUSED.id == self.data.presetLastUsed)
				if (indexLastUsed == -1) {
					indexLastUsed = 0
				}
				self.presetLastUsedIndex = indexLastUsed
				variableValues.presetLastUsed = c.CHOICES_PRESETS()[indexLastUsed].label
				variableValues.presetLastUsedNumber = self.data.presetLastUsed
			}

			if (SERIES.variables.presetRecallMode == true) {
				let index = c.CHOICES_PRESETRECALLMODES.findIndex(
					(PRESETRECALLMODE) => PRESETRECALLMODE.id == self.data.presetRecallMode,
				)
				if (index == -1) {
					index = 0
				}
				self.presetRecallModeIndex = index
				variableValues.presetRecallMode = c.CHOICES_PRESETRECALLMODES[index].label
			}

			//The drive time and speed actions both accept a variable, which can carry
			//a value that sits between two rungs of the ladder. Fall back to the raw
			//value rather than letting an unmatched lookup throw and take every
			//other variable down with it.
			if (SERIES.variables.presetTimeValue == true) {
				let rung = c.CHOICES_PSTIME().find((PRESETTIMEVALUE) => PRESETTIMEVALUE.id == self.data.presetTimeValue)
				variableValues.presetTimeValue = rung ? rung.varLabel : self.data.presetTimeValue / 1000
			}

			if (SERIES.variables.presetSpeedValue == true) {
				let rung = c.CHOICES_PSSPEED().find((PRESETSPEEDVALUE) => PRESETSPEEDVALUE.id == self.data.presetSpeedValue)
				variableValues.presetSpeedValue = rung ? rung.varLabel : self.data.presetSpeedValue
			}

			self.setVariableValues(variableValues)
		} catch (error) {
			self.log('error', 'Error parsing Variables from PTZ: ' + String(error))
			self.log('debug', String(error.stack))
		}
	},
}
