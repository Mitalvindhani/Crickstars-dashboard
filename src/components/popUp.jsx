import React, { useState, useEffect, useCallback } from "react"
import "../styles/popUp.css"
import { XMarkIcon } from "@heroicons/react/24/outline"
import STRINGS from "../globals/strings"
import endpoints from "../api/endpoints"

function PopUp({ bowler, onClose, matchId, matchType }) {
	const [oversList, setOversList] = useState([])
	// const [bowlingStyle, setBowlingStyle] = useState("Unknown")
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)

	// console.log(bowlingStyle);
	const fetchBowlerHistory = useCallback(async () => {
		if (!matchId || !matchType || !bowler?.bowler_name) {
			setError(STRINGS.MISSING_PARAMETERS)
			setOversList([])
			// setBowlingStyle("Unknown")
			return
		}
		// console.log("Missing parameters:", { matchId, matchType, bowler_name: bowler?.bowler_name, bowler_id: bowler?.bowler_id, team_name: bowler?.team_name })
		try {
			setLoading(true)
			setError(null)

			console.log(`Sending BowlerHistory API request:`, { matchId, matchType, bowler })

			const result = await endpoints.fetchBowlerHistory(matchId, matchType, bowler)
			// console.log(`BowlerHistory API Response for bowler: ${bowler.bowler_name}, match_type: ${matchType}:`, result)

			if (result.success && result.data && Array.isArray(result.data.over_data) && result.data.over_data.length > 0) {
				// setBowlingStyle(result.data.bowling_style_name || "Unknown")
				const mappedOvers = result.data.over_data.map(over => ({
					over_number: over.over_number || "0.0",
					total_run: over.total_run || 0,
					balls: (over.over_info || []).map(ball => ({
						runs: ball.runs !== undefined ? String(ball.runs) : "0",
						is_four: !!ball.is_four,
						is_six: !!ball.is_six,
						is_out: !!ball.is_out,
						is_wide_ball: !!ball.is_wide_ball,
						is_no_ball: !!ball.is_no_ball,
						is_bye: !!ball.is_bye,
						is_leg_bye: !!ball.is_leg_bye
					}))
				}))
				setOversList(mappedOvers)
			} else {
				// console.warn(`No valid over_data for bowler: ${bowler.bowler_name}, match_type: ${matchType}:`, result)
				setError(result.message || STRINGS.NO_OVER_DATA)
				setOversList([])
				// setBowlingStyle(result.data?.bowling_style_name || "Unknown")
			}
		} catch (err) {
			// console.error(`BowlerHistory API Error for bowler: ${bowler.bowler_name}, match_type: ${matchType}:`, err.message)
			setError(`${STRINGS.FAILED_TO_FETCH_BOWLER_HISTORY}${err.message}`)
			setOversList([])
			// setBowlingStyle("Unknown")
		} finally {
			setLoading(false)
		}
	}, [bowler, matchId, matchType])

	useEffect(() => {
		fetchBowlerHistory()
		document.body.classList.add("modal-open")
		return () => {
			document.body.classList.remove("modal-open")
		}
	}, [fetchBowlerHistory])

	const getDotColor = (ball) => {
		if (ball.is_out) return "dot red"
		if (ball.is_six) return "dot green"
		if (ball.is_four) return "dot green"
		if (ball.is_wide_ball) return "dot gray"
		if (ball.is_no_ball) return "dot gray"
		if (ball.is_bye || ball.is_leg_bye) return "dot gray"
		return "dot gray"
	}

	// const getDisplayText = (ball) => {
	// 	if (ball.is_out) return "WK"
	// 	if (ball.is_wide_ball) return "WD"
	// 	if (ball.is_no_ball) return "NB"
	// 	if (ball.is_bye) return "B"
	// 	if (ball.is_leg_bye) return "LB"
	// 	return ""
	// }

	return (
		<div className="pop-up">
			<div className="pop-up-header">
				<label className="bowling-label">
					{STRINGS.BOWLING_HIGHLIGHTS}
					<XMarkIcon
						className="cancel-icon"
						onClick={onClose}
						style={{ height: "30px", width: "30px" }}
					/>
				</label>
				<label className="name-label">
					{bowler?.bowler_name || STRINGS.UNKNOWN_BOWLER}
					{/* <span className="dot-seprator">{STRINGS.DOT_SEPARATOR}</span>
					{bowlingStyle}  */}
				</label>
			</div>
			<div className="scrollable-popup-contant">
				{loading ? (
					<div className="loader">{STRINGS.LOADING_BOWLER_HIGHLIGHTS}</div>
				) : error ? (
					<div className="error-message">
						<p>{error}</p>
					</div>
				) : oversList.length > 0 ? (
					oversList.map((over, index) => (
						<React.Fragment key={index}>
							<div className="over-row">
								<div className="over-dots">
									<div style={{ display: "flex", justifyContent: "space-between" }}>
										<label className="over-label">{STRINGS.OVER_LABEL(over.over_number)}</label>
										<label className="runs-label">{STRINGS.RUNS_LABEL(over.total_run)}</label>
									</div>
									<div className="dots-container">
										{over.balls.map((ball, idx) => {
											let displayText = ""

											if (ball.is_out) displayText = "WK"
											if (ball.is_wide_ball) displayText = "WD"
											if (ball.is_no_ball) displayText = "NB"
											if (ball.is_bye) displayText = "B"
											if (ball.is_leg_bye) displayText = "LB"

											return (
												<div
													key={idx}
												>
													<span className={getDotColor(ball)}>
														{ball.runs}
													</span>
													{displayText && (<span style={{ fontWeight: "500", fontSize: "12px", lineHeight: "16px", textAlign: "center", color: "#717171", marginTop: "5px"}}>
														{displayText}
													</span>)}
												</div>
											)
										})}
									</div>
								</div>
							</div>
						</React.Fragment>
					))
				) : (
					<div className="no-data">
						<p>{STRINGS.NO_OVER_HISTORY}</p>
					</div>
				)}
			</div>
		</div>
	)
}

export default PopUp