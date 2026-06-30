class HomeController < ApplicationController
  def welcome
    render inertia: { email: current_user.email }
  end
end
