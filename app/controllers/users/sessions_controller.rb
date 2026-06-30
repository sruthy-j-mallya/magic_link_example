# frozen_string_literal: true

class Users::SessionsController < Devise::Passwordless::SessionsController
  def new
    render inertia: {}
  end
end
